package com.auctechmarcom.aucwin.calllog

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.provider.CallLog
import android.telephony.PhoneNumberUtils
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID

/**
 * Only explicitly consented outbound CRM calls are queued. Matching and
 * reconciliation happen locally; only the matched outcome, duration and
 * timestamp are posted. Personal/unrelated call history is never uploaded.
 */
object CallPending {
  private const val PREFS = "aucwin_call_pending"
  private const val KEY = "queue"
  // A new consent version deliberately ignores queues created before disclosure.
  private const val CONSENT = "tracking_consent_v1"
  private const val MAX_DIAL_DELAY = 5L * 60 * 1000
  private const val MAX_QUEUE_AGE = 24L * 3600 * 1000

  private fun prefs(ctx: Context) =
    ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

  private fun loadQueue(ctx: Context): JSONArray = try {
    JSONArray(prefs(ctx).getString(KEY, "[]") ?: "[]")
  } catch (_: Exception) {
    JSONArray()
  }

  private fun saveQueue(ctx: Context, arr: JSONArray) {
    prefs(ctx).edit().putString(KEY, arr.toString()).commit()
  }

  fun preference(ctx: Context): String =
    prefs(ctx).getString(CONSENT, "not_configured") ?: "not_configured"

  private fun permissionsGranted(ctx: Context): Boolean =
    ctx.checkSelfPermission(Manifest.permission.READ_CALL_LOG) == PackageManager.PERMISSION_GRANTED &&
      ctx.checkSelfPermission(Manifest.permission.READ_PHONE_STATE) == PackageManager.PERMISSION_GRANTED

  fun trackingAllowed(ctx: Context): Boolean =
    preference(ctx) == "enabled" && permissionsGranted(ctx)

  @Synchronized
  fun setPreference(ctx: Context, value: String): Boolean {
    if (value !in listOf("enabled", "disabled", "not_configured")) return false
    if (value == "enabled" && !permissionsGranted(ctx)) return false
    val editor = prefs(ctx).edit().putString(CONSENT, value)
    if (value != "enabled" || preference(ctx) != "enabled") editor.remove(KEY)
    return editor.commit()
  }

  @Synchronized
  fun arm(
    ctx: Context,
    leadId: String,
    kind: String,
    number: String,
    apiUrl: String,
    token: String,
    workspace: String,
  ): String {
    if (!trackingAllowed(ctx) || token.isBlank() || workspace.isBlank() ||
      apiUrl.isBlank() || leadId.isBlank() || kind !in listOf("lead", "client") ||
      number.filter { it.isDigit() }.isBlank()) return ""
    val id = UUID.randomUUID().toString()
    val arr = loadQueue(ctx)
    arr.put(
      JSONObject()
        .put("id", id)
        .put("leadId", leadId)
        .put("kind", kind)
        .put("number", number)
        .put("apiUrl", apiUrl)
        .put("token", token)
        .put("workspace", workspace)
        .put("startedAt", System.currentTimeMillis()),
    )
    saveQueue(ctx, arr)
    return id
  }

  @Synchronized
  fun cancel(ctx: Context, id: String) {
    val arr = loadQueue(ctx)
    val keep = JSONArray()
    for (i in 0 until arr.length()) {
      val e = arr.optJSONObject(i) ?: continue
      if (e.optString("id") != id) keep.put(e)
    }
    saveQueue(ctx, keep)
  }

  // No number-agnostic fallback; tolerate international formatting only.
  private fun matchesNumber(want: String, actual: String): Boolean {
    val w = PhoneNumberUtils.normalizeNumber(want)
    val a = PhoneNumberUtils.normalizeNumber(actual)
    if (w.isBlank() || a.isBlank()) return false
    if (w == a) return true
    val wd = w.filter { it.isDigit() }
    val ad = a.filter { it.isDigit() }
    if (wd == ad) return true
    if (w.startsWith("+") && a.startsWith("+")) return false
    if (minOf(wd.length, ad.length) < 10) return false
    return (w.startsWith("+") && wd.endsWith(ad)) ||
      (a.startsWith("+") && ad.endsWith(wd))
  }

  private data class CallRow(val ts: Long, val dur: Long, val num: String)

  private fun readOutgoing(ctx: Context, from: Long, to: Long): List<CallRow> {
    val out = ArrayList<CallRow>()
    ctx.contentResolver.query(
      CallLog.Calls.CONTENT_URI,
      arrayOf(CallLog.Calls.NUMBER, CallLog.Calls.DURATION, CallLog.Calls.DATE),
      CallLog.Calls.TYPE + " = ? AND " + CallLog.Calls.DATE + " >= ? AND " + CallLog.Calls.DATE + " <= ?",
      arrayOf(CallLog.Calls.OUTGOING_TYPE.toString(), from.toString(), to.toString()),
      CallLog.Calls.DATE + " ASC",
    )?.use { c ->
      while (c.moveToNext()) {
        out.add(CallRow(c.getLong(2), c.getLong(1), c.getString(0) ?: ""))
      }
    }
    return out
  }

  /** Drop old sessions rather than reassigning a pending call to another account. */
  @Synchronized
  fun processForSession(ctx: Context, apiUrl: String, token: String, workspace: String): String {
    if (!trackingAllowed(ctx) || token.isBlank() || workspace.isBlank()) return "disabled"
    val arr = loadQueue(ctx)
    val keep = JSONArray()
    for (i in 0 until arr.length()) {
      val e = arr.optJSONObject(i) ?: continue
      if (e.optString("apiUrl") == apiUrl && e.optString("token") == token &&
        e.optString("workspace") == workspace) keep.put(e)
    }
    saveQueue(ctx, keep)
    return process(ctx)
  }

  /** Reconcile only a non-empty, consented queue. No SMS access is used. */
  @Synchronized
  fun process(ctx: Context): String {
    if (!trackingAllowed(ctx)) return "disabled"
    val arr = loadQueue(ctx)
    val now = System.currentTimeMillis()
    val entries = ArrayList<JSONObject>()
    for (i in 0 until arr.length()) {
      val e = arr.optJSONObject(i) ?: continue
      val startedAt = e.optLong("startedAt", 0)
      if (e.optString("id").isBlank() || e.optString("workspace").isBlank() ||
        e.optString("token").isBlank() || startedAt <= 0 ||
        now - startedAt > MAX_QUEUE_AGE) continue
      entries.add(e)
    }
    entries.sortBy { it.optLong("startedAt") }
    if (entries.isEmpty()) {
      saveQueue(ctx, JSONArray())
      return "none"
    }

    val postedIdx = HashSet<Int>()
    val usedTs = HashSet<Long>()
    val summary = StringBuilder()
    // Retry because Android may write a call-log row shortly after hangup.
    for (attempt in 0 until 4) {
      if (!trackingAllowed(ctx)) break
      for ((idx, e) in entries.withIndex()) {
        if (postedIdx.contains(idx)) continue
        val startedAt = e.optLong("startedAt")
        val want = e.optString("number")
        // If another CRM call to this number was armed later, its log belongs
        // to that later call, not an earlier abandoned dialer attempt.
        val nextStart = entries.drop(idx + 1).firstOrNull {
          matchesNumber(want, it.optString("number"))
        }?.optLong("startedAt")
        val end = minOf(startedAt + MAX_DIAL_DELAY, (nextStart ?: Long.MAX_VALUE) - 1)
        if (end < startedAt) continue
        val chosen = readOutgoing(ctx, startedAt, end).firstOrNull {
          !usedTs.contains(it.ts) && matchesNumber(want, it.num)
        } ?: continue
        if (!trackingAllowed(ctx)) break
        val duration = maxOf(0L, chosen.dur)
        val outcome = if (duration > 0) "answered" else "not_answered"
        val path = if (e.optString("kind") == "client") "clients" else "leads"
        val body = JSONObject()
          .put("outcome", outcome)
          .put("duration_seconds", duration)
          .put("call_ts", chosen.ts)
          .toString()
        val ok = post(
          "${e.optString("apiUrl")}/api/$path/${e.optString("leadId")}/log-call",
          e.optString("token"), e.optString("workspace"), body,
        )
        if (ok) {
          usedTs.add(chosen.ts)
          postedIdx.add(idx)
          summary.append("$outcome:$duration;")
        }
      }
      if (postedIdx.size == entries.size) break
      if (attempt < 3) {
        try { Thread.sleep(1200) } catch (_: InterruptedException) { break }
      }
    }

    val remaining = JSONArray()
    for ((idx, e) in entries.withIndex()) if (!postedIdx.contains(idx)) remaining.put(e)
    saveQueue(ctx, remaining)
    return if (summary.isEmpty()) "no-match" else summary.toString()
  }

  private fun post(urlStr: String, token: String, workspace: String, body: String): Boolean {
    var connection: HttpURLConnection? = null
    return try {
      val con = URL(urlStr).openConnection() as HttpURLConnection
      connection = con
      con.requestMethod = "POST"
      con.connectTimeout = 10000
      con.readTimeout = 10000
      con.doOutput = true
      con.setRequestProperty("Content-Type", "application/json")
      con.setRequestProperty("Accept", "application/json")
      con.setRequestProperty("Authorization", "Bearer $token")
      con.setRequestProperty("x-workspace-id", workspace)
      con.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
      con.responseCode in 200..299
    } catch (_: Exception) {
      false
    } finally {
      connection?.disconnect()
    }
  }
}
