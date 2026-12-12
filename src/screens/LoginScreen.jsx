import { useState, useEffect } from "react";
import { Image, KeyboardAvoidingView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/lib/auth";
import { Button, C, Input, KeyboardScrollView, PasswordInput } from "@/components/ui";
import { BrandLogo } from "@/components/Brand";

/** Label + input with an icon on the left. */
function LabeledField({ label, icon, children }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 13, fontWeight: "600", color: C.muted, marginBottom: 6 }}>{label}</Text>
      <View style={{ justifyContent: "center" }}>
        {children}
        <Ionicons
          name={icon}
          size={19}
          color={C.faint}
          style={{ position: "absolute", left: 13 }}
          pointerEvents="none"
        />
      </View>
    </View>
  );
}

const friendly = (err) => {
  if (err === "Invalid login credentials" || err === "Invalid password")
    return "Incorrect password. Please try again.";
  if (err?.includes("Workspace") && err?.includes("not found"))
    return "This workspace doesn't exist. Check your subdomain and try again.";
  if (err?.includes("suspended") || err?.includes("deactivated"))
    return "This workspace is currently unavailable. Please contact support.";
  if (err?.includes("No account found"))
    return "No account found with this email address.";
  return err;
};

export default function LoginScreen() {
  const { signIn, error: authError, clearError, isLoading: authLoading } = useAuth();

  // Two-step state
  const [step, setStep] = useState(1); // 1 = email, 2 = password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [workspace, setWorkspace] = useState(null); // Company info from step 1
  const [localError, setLocalError] = useState(null);
  const [busy, setBusy] = useState(false);

  const error = authError || localError;

  // Debug: Track error state
  useEffect(() => {
    console.log('⚠️ Error state:', {
      error: error || 'none',
      authError: authError || 'none',
      localError: localError || 'none',
      step,
    });
  }, [error, authError, localError, step]);

  // Clear errors when user starts typing
  useEffect(() => {
    if (error) {
      clearError();
      setLocalError(null);
    }
  }, [email, password]);

  // Step 1: Check email and get company info
  async function checkEmail() {
    if (!email.trim()) {
      setLocalError('Please enter your email');
      return;
    }

    console.log('🔵 Checking email:', email.trim());
    setBusy(true);
    setLocalError(null);

    try {
      const API_URL = process.env.EXPO_PUBLIC_API_URL;
      const response = await fetch(`${API_URL}/api/auth/check-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() })
      });

      const data = await response.json();
      console.log('📡 Check email response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Failed to check email');
      }

      if (data.data.found) {
        console.log('✅ Email found, workspace:', data.data.workspace.name);
        setWorkspace(data.data.workspace);
        setStep(2); // Move to password step
      } else {
        console.log('❌ Email not found');
        setLocalError('No account found with this email address.');
      }
    } catch (e) {
      console.error('❌ Error checking email:', e);
      setLocalError(friendly(e.message));
    } finally {
      setBusy(false);
    }
  }

  // Step 2: Login with password
  async function loginWithPassword() {
    if (!password) {
      setLocalError('Please enter your password');
      return;
    }

    console.log('🔵 Logging in with password...');
    setBusy(true);
    setLocalError(null);
    clearError(); // Clear any previous auth errors

    try {
      // Use signIn from auth context with the detected subdomain
      const err = await signIn(
        workspace.subdomain,
        email.trim().toLowerCase(),
        password
      );

      console.log('🔄 SignIn returned:', err === null ? 'SUCCESS' : `ERROR: ${err}`);

      if (err) {
        console.error('❌ Login failed:', err);
        const friendlyError = friendly(err);
        console.log('📝 Setting error message:', friendlyError);
        setLocalError(friendlyError);
        setBusy(false);
      } else {
        console.log('✅ Login successful!');
        // Show success briefly before navigation
        setLocalError(null);

        // Small delay to ensure profile state is updated
        setTimeout(() => {
          console.log('🔄 Profile should be updated now');
        }, 100);

        // Keep busy=true, let App.jsx handle navigation
      }
    } catch (error) {
      console.error('❌ Unexpected error in loginWithPassword:', error);
      setLocalError('An unexpected error occurred. Please try again.');
      setBusy(false);
    }
  }

  // Go back to email step
  function goBack() {
    setStep(1);
    setPassword("");
    setWorkspace(null);
    setLocalError(null);
    clearError();
  }

  const inputStyle = { paddingLeft: 42, paddingVertical: 13, borderRadius: 12, backgroundColor: "#F7F9FB" };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.dark, overflow: "hidden" }}>
      {/* Soft background circles */}
      <View pointerEvents="none" style={{ position: "absolute", top: -120, right: -100, width: 300, height: 300, borderRadius: 150, backgroundColor: C.accent, opacity: 0.14 }} />
      <View pointerEvents="none" style={{ position: "absolute", bottom: -140, left: -110, width: 320, height: 320, borderRadius: 160, backgroundColor: C.accent, opacity: 0.08 }} />

      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <KeyboardScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 20, paddingVertical: 24 }}
        >
          {/* AucWin logo */}
          <View style={{ alignItems: "center", marginBottom: 30 }}>
            <BrandLogo width={250} variant="white" />
          </View>

          {/* Card */}
          <View
            style={{
              width: "100%",
              maxWidth: 420,
              backgroundColor: "#fff",
              borderRadius: 24,
              padding: 22,
              shadowColor: "#000",
              shadowOpacity: 0.2,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 12 },
              elevation: 10,
            }}
          >
            {/* Step 1: Email Input */}
            {step === 1 && (
              <>
                <Text style={{ fontSize: 22, fontWeight: "800", color: C.text, textAlign: "center" }}>Welcome back</Text>
                <Text style={{ fontSize: 14, color: C.muted, textAlign: "center", marginTop: 4, marginBottom: 22 }}>
                  Enter your email to continue
                </Text>

                <LabeledField label="Email address" icon="mail-outline">
                  <Input
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@company.com"
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    autoComplete="email"
                    textContentType="username"
                    returnKeyType="go"
                    onSubmitEditing={checkEmail}
                    autoFocus
                    style={inputStyle}
                  />
                </LabeledField>

                {error && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                      backgroundColor: "#FFF4ED",
                      borderColor: "#FFE4D1",
                      borderWidth: 1,
                      borderRadius: 12,
                      padding: 12,
                      marginBottom: 14,
                    }}
                  >
                    <Ionicons name="alert-circle-outline" size={18} color={C.danger} />
                    <Text style={{ color: C.danger, fontSize: 13, flex: 1 }}>{error}</Text>
                  </View>
                )}

                <Button
                  title="Continue"
                  onPress={checkEmail}
                  loading={busy}
                  disabled={!email.trim()}
                  style={{ paddingVertical: 15, borderRadius: 12, marginTop: 4 }}
                />
              </>
            )}

            {/* Step 2: Password Input with Company Branding */}
            {step === 2 && workspace && (
              <>
                {/* Company Logo & Name */}
                <View style={{ alignItems: "center", marginBottom: 20 }}>
                  {workspace.logo ? (
                    <Image
                      source={{ uri: workspace.logo }}
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 16,
                        backgroundColor: "#F7F9FB",
                        borderWidth: 2,
                        borderColor: "#E2E8F0"
                      }}
                      resizeMode="contain"
                    />
                  ) : (
                    <View
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 16,
                        backgroundColor: "#E0F2F1",
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: 2,
                        borderColor: "#B2DFDB"
                      }}
                    >
                      <Text style={{ fontSize: 32, fontWeight: "800", color: C.accent }}>
                        {workspace.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                  )}
                  <Text style={{ fontSize: 20, fontWeight: "800", color: C.text, marginTop: 12, textAlign: "center" }}>
                    {workspace.name}
                  </Text>
                  <Text style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>
                    {workspace.software || 'CRM'}
                  </Text>
                </View>

                {/* Back button with email */}
                <TouchableOpacity
                  onPress={goBack}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 16,
                    paddingVertical: 6
                  }}
                >
                  <Ionicons name="arrow-back" size={18} color={C.muted} />
                  <Text style={{ fontSize: 14, color: C.muted, fontWeight: "600" }}>{email}</Text>
                </TouchableOpacity>

                <LabeledField label="Password" icon="lock-closed-outline">
                  <PasswordInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    autoComplete="password"
                    textContentType="password"
                    returnKeyType="go"
                    onSubmitEditing={loginWithPassword}
                    autoFocus
                    style={inputStyle}
                  />
                </LabeledField>

                {error && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                      backgroundColor: "#FFF4ED",
                      borderColor: "#FFE4D1",
                      borderWidth: 1,
                      borderRadius: 12,
                      padding: 12,
                      marginBottom: 14,
                    }}
                  >
                    <Ionicons name="alert-circle-outline" size={18} color={C.danger} />
                    <Text style={{ color: C.danger, fontSize: 13, flex: 1 }}>{error}</Text>
                  </View>
                )}

                <Button
                  title="Sign in"
                  onPress={loginWithPassword}
                  loading={busy}
                  disabled={!password}
                  style={{ paddingVertical: 15, borderRadius: 12, marginTop: 4 }}
                />
              </>
            )}
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 22 }}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#64748B" />
            <Text style={{ color: "#94A3B8", fontSize: 12, textAlign: "center" }}>
              Accounts are created by your administrator
            </Text>
          </View>
        </KeyboardScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
