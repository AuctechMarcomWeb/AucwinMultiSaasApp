import { Alert, Linking, Platform, PermissionsAndroid } from "react-native";
import { requireNativeModule } from "expo-modules-core";
import { API_URL, getToken, getSubdomain } from "./http";
import { telUri, cleanPhone } from "./phone";

let nativeModule;
function callLogModule() {
  if (nativeModule !== undefined) return nativeModule;
  try {
    nativeModule = Platform.OS === "android" ? requireNativeModule("AucwinCallLog") : null;
  } catch {
    nativeModule = null;
  }
  return nativeModule;
}

const requiredPermissions = [
  PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
  PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
];

export const callTrackingSupported = () =>
  Platform.OS === "android" && !!callLogModule()?.getTrackingPreference;

async function permissionsGranted() {
  try {
    return Platform.OS === "android" &&
      (await Promise.all(requiredPermissions.map((p) => PermissionsAndroid.check(p)))).every(Boolean);
  } catch {
    return false;
  }
}

export async function getCallTrackingStatus() {
  if (!callTrackingSupported()) return "unavailable";
  try {
    const preference = await callLogModule().getTrackingPreference();
    if (preference === "enabled") return (await permissionsGranted()) ? "enabled" : "permission_missing";
    return preference === "disabled" ? "disabled" : "not_configured";
  } catch {
    return "unavailable";
  }
}

export async function disableCallTracking() {
  try {
    await callLogModule()?.setTrackingPreference?.("disabled");
  } catch {
    // Older builds / unsupported platforms.
  }
}

// Separate, explicit disclosure BEFORE the Android permission dialog.
// Rationale supplied to PermissionsAndroid.request is not reliably shown on first request.
function askForDisclosureConsent() {
  return new Promise((resolve) => {
    Alert.alert(
      "Enable CRM call tracking?",
      "AucWin accesses your device call log and phone call state to match outgoing calls that you initiate from a lead or customer in the CRM. The matched call's timestamp, answered status and duration are sent to your company's CRM server for activity history and reports, including when AucWin is in the background. AucWin does not record call audio or send unrelated call history. You can call without tracking and turn tracking off in More > My Calls.",
      [
        { text: "Not now", style: "cancel", onPress: () => resolve(false) },
        { text: "Continue", onPress: () => resolve(true) },
      ],
      { cancelable: false },
    );
  });
}

function showPermissionDenied(permanentlyDenied) {
  const message = permanentlyDenied
    ? "You can still make calls without automatic tracking. To enable it later, allow Call logs and Phone in Android app settings, then enable tracking in More > My Calls."
    : "You can still make calls without automatic outcome or duration tracking. To enable tracking later, open More > My Calls.";
  return new Promise((resolve) => {
    Alert.alert("Call tracking is off", message, [{ text: "OK", onPress: resolve }], { cancelable: false });
  });
}

let permissionFlow;
export function enableCallTracking() {
  if (permissionFlow) return permissionFlow;
  permissionFlow = (async () => {
    if (!callTrackingSupported()) return false;
    try {
      if ((await getCallTrackingStatus()) === "enabled") return true;
      if (!(await askForDisclosureConsent())) {
        await disableCallTracking();
        return false;
      }
      const missing = [];
      for (const permission of requiredPermissions) {
        if (!(await PermissionsAndroid.check(permission))) missing.push(permission);
      }
      if (missing.length > 0) {
        const results = await PermissionsAndroid.requestMultiple(missing);
        if (!missing.every((p) => results[p] === PermissionsAndroid.RESULTS.GRANTED)) {
          await disableCallTracking();
          await showPermissionDenied(missing.some((p) => results[p] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN));
          return false;
        }
      }
      if (!(await permissionsGranted())) {
        await disableCallTracking();
        return false;
      }
      return (await callLogModule().setTrackingPreference("enabled")) === true;
    } catch {
      await disableCallTracking();
      return false;
    }
  })().finally(() => { permissionFlow = null; });
  return permissionFlow;
}

let openingCall = false;
// Keep dialer and tracking ordered: disclose, request, arm, then dial.
export async function placeCrmCall(recordId, phone, kind) {
  if (openingCall) return;
  openingCall = true;
  let pendingId = "";
  try {
    const status = await getCallTrackingStatus();
    const canTrack = status === "enabled" ||
      ((status === "not_configured" || status === "permission_missing") && await enableCallTracking());
    if (canTrack && API_URL && getToken() && getSubdomain()) {
      try {
        pendingId = await callLogModule().armCall(
          String(recordId), kind, cleanPhone(phone), API_URL,
          getToken(), getSubdomain(),
        );
      } catch {
        // A tracking failure must not prevent dialing.
      }
    }
    await Linking.openURL(telUri(phone));
  } catch {
    if (pendingId) {
      try { await callLogModule()?.cancelCall?.(pendingId); } catch {}
    }
    Alert.alert("Not available", "No app on this device can open that.");
  } finally {
    openingCall = false;
  }
}

// Catch up only for consented calls associated with this exact authenticated session.
export async function reconcilePendingCall() {
  if (!getToken() || !getSubdomain() || !(await permissionsGranted())) return;
  try {
    if ((await getCallTrackingStatus()) !== "enabled") return;
    await callLogModule()?.flushPending?.(API_URL, getToken(), getSubdomain());
  } catch {
    // Retry on next foreground.
  }
}

export async function clearCallTrackingSession() {
  try {
    await callLogModule()?.setTrackingPreference?.("not_configured");
  } catch {}
}
