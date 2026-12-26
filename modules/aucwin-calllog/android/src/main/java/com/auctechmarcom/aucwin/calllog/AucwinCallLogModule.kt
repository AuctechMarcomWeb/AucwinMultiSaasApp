package com.auctechmarcom.aucwin.calllog

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** Android-only bridge. Consent and permission checks are enforced natively. */
class AucwinCallLogModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("AucwinCallLog")

    AsyncFunction("getTrackingPreference") {
      val ctx = appContext.reactContext ?: return@AsyncFunction "not_configured"
      CallPending.preference(ctx)
    }

    AsyncFunction("setTrackingPreference") { preference: String ->
      val ctx = appContext.reactContext ?: return@AsyncFunction false
      CallPending.setPreference(ctx, preference)
    }

    AsyncFunction("armCall") { leadId: String, kind: String, number: String, apiUrl: String, token: String, workspace: String ->
      val ctx = appContext.reactContext ?: return@AsyncFunction ""
      CallPending.arm(ctx, leadId, kind, number, apiUrl, token, workspace)
    }

    AsyncFunction("cancelCall") { id: String ->
      val ctx = appContext.reactContext ?: return@AsyncFunction false
      CallPending.cancel(ctx, id)
      true
    }

    AsyncFunction("flushPending") { apiUrl: String, token: String, workspace: String ->
      val ctx = appContext.reactContext ?: return@AsyncFunction "none"
      CallPending.processForSession(ctx, apiUrl, token, workspace)
    }
  }
}
