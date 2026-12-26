const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const babel = require("@babel/core");
const parser = require("@babel/parser");
const root = path.resolve(__dirname, "..");
const files = ["src/lib/callTracking.js", "src/lib/auth.jsx", "src/screens/LeadDetailScreen.jsx", "src/screens/ClientsScreen.jsx", "src/screens/MyCallsScreen.jsx"];
for (const file of files) {
  parser.parse(fs.readFileSync(path.join(root, file), "utf8"), { sourceType: "module", plugins: ["jsx"] });
}
const transformed = babel.transformSync(fs.readFileSync(path.join(root, files[0]), "utf8"), {
  configFile: false, babelrc: false, plugins: [require("@babel/plugin-transform-modules-commonjs")],
}).code;
const tick = () => new Promise((resolve) => setImmediate(resolve));
function makeHarness({ platform = "android", grant = true, initial = "not_configured", dialError = false } = {}) {
  const events = [];
  const dialogs = [];
  const permissions = new Set();
  let preference = initial;
  const native = {
    getTrackingPreference: async () => preference,
    setTrackingPreference: async (p) => { events.push("pref:" + p); preference = p; return true; },
    armCall: async (...args) => { events.push("arm:" + args[1] + ":" + args[5]); return "pending-key"; },
    cancelCall: async (id) => { events.push("cancel:" + id); },
    flushPending: async () => { events.push("flush"); },
  };
  const rn = {
    Platform: { OS: platform },
    Alert: { alert: (title, message, buttons) => { events.push("dialog:" + title); dialogs.push(buttons); } },
    Linking: { openURL: async () => { events.push("dial"); if (dialError) throw new Error("dial failed"); } },
    PermissionsAndroid: {
      PERMISSIONS: { READ_CALL_LOG: "log", READ_PHONE_STATE: "state" },
      RESULTS: { GRANTED: "granted", DENIED: "denied", NEVER_ASK_AGAIN: "never_ask_again" },
      check: async (p) => permissions.has(p),
      requestMultiple: async (ps) => {
        events.push("android-permissions");
        if (grant) ps.forEach((p) => permissions.add(p));
        return Object.fromEntries(ps.map((p) => [p, grant ? "granted" : "denied"]));
      },
    },
  };
  const module = { exports: {} };
  vm.runInNewContext(transformed, {
    exports: module.exports, module,
    require: (id) => ({
      "react-native": rn,
      "expo-modules-core": { requireNativeModule: () => native },
      "./http": { API_URL: "https://example.invalid", getToken: () => "test-token", getSubdomain: () => "test-tenant" },
      "./phone": { cleanPhone: (p) => p, telUri: (p) => "tel:" + p },
    })[id],
  });
  return { api: module.exports, events, dialogs, permissions };
}
async function select(h, label) {
  await tick();
  const btn = h.dialogs.shift().find((b) => b.text === label);
  assert.ok(btn, "expected " + label);
  btn.onPress();
}
async function run() {
  {
    const h = makeHarness();
    const p = h.api.placeCrmCall("123", "5551234567", "lead");
    await tick();
    assert.deepEqual(h.events, ["dialog:Enable CRM call tracking?"]);
    await select(h, "Continue");
    await p;
    assert.deepEqual(h.events, ["dialog:Enable CRM call tracking?", "android-permissions", "pref:enabled", "arm:lead:test-tenant", "dial"]);
    await h.api.reconcilePendingCall();
    assert.equal(h.events.at(-1), "flush");
    await h.api.disableCallTracking();
    await h.api.placeCrmCall("123", "5551234567", "client");
    assert.deepEqual(h.events.slice(-2), ["pref:disabled", "dial"]);
    console.log("PASS: consent -> runtime permission -> arm -> dial; opt-out; foreground reconciliation");
  }
  {
    const h = makeHarness();
    const p = h.api.placeCrmCall("123", "5551234567", "client");
    await select(h, "Not now");
    await p;
    assert.deepEqual(h.events, ["dialog:Enable CRM call tracking?", "pref:disabled", "dial"]);
    await h.api.reconcilePendingCall();
    assert.equal(h.events.at(-1), "dial");
    console.log("PASS: decline still dials, no call-log arm or upload");
  }
  {
    const h = makeHarness({ grant: false });
    const p = h.api.placeCrmCall("123", "5551234567", "lead");
    await select(h, "Continue");
    await tick();
    assert.ok(!h.events.includes("dial"), "wait for denied-permission explanation");
    await select(h, "OK");
    await p;
    assert.deepEqual(h.events, ["dialog:Enable CRM call tracking?", "android-permissions", "pref:disabled", "dialog:Call tracking is off", "dial"]);
    console.log("PASS: permission denial does not arm tracking or block calling");
  }
  {
    const h = makeHarness({ initial: "enabled", dialError: true });
    h.permissions.add("log"); h.permissions.add("state");
    await h.api.placeCrmCall("123", "5551234567", "client");
    assert.deepEqual(h.events, ["arm:client:test-tenant", "dial", "cancel:pending-key", "dialog:Not available"]);
    console.log("PASS: failed dial cancels pending call");
  }
  {
    const h = makeHarness({ platform: "ios" });
    assert.equal(await h.api.getCallTrackingStatus(), "unavailable");
    assert.equal(await h.api.enableCallTracking(), false);
    console.log("PASS: native call tracking disabled on unsupported platform");
  }
  console.log("PASS: all five modified JS/JSX files parse");
}
run().catch((e) => { console.error(e); process.exitCode = 1; });
