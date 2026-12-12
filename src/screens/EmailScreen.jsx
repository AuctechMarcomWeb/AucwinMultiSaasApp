import { useState } from "react";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button, C, Input, KeyboardScrollView } from "@/components/ui";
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

export default function EmailScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // Clear error when user starts typing
  const handleEmailChange = (text) => {
    setEmail(text);
    if (error) {
      setError(null);
    }
  };

  async function handleContinue() {
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    console.log('🔵 Checking email:', email.trim());
    setBusy(true);
    setError(null);

    try {
      const API_URL = process.env.EXPO_PUBLIC_API_URL;
      const response = await fetch(`${API_URL}/api/auth/check-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() })
      });

      const data = await response.json();
      console.log('📡 Check email response:', JSON.stringify(data, null, 2));
      console.log('📦 Response structure:', {
        success: data.success,
        hasData: !!data.data,
        found: data.data?.found,
        hasWorkspace: !!data.data?.workspace,
        workspaceName: data.data?.workspace?.name,
        workspaceLogo: data.data?.workspace?.logo,
      });

      if (!response.ok) {
        throw new Error(data.message || 'Failed to check email');
      }

      if (data.data.found) {
        if (!data.data.workspace) {
          console.error('❌ Email found but workspace data missing!');
          setError('Server error: workspace data missing. Please contact support.');
          return;
        }

        console.log('✅ Email found, navigating to password screen');
        console.log('📤 Passing params:', {
          email: email.trim().toLowerCase(),
          workspace: data.data.workspace,
          user: data.data.user
        });

        // Navigate to password screen with workspace data
        navigation.navigate('PasswordScreen', {
          email: email.trim().toLowerCase(),
          workspace: data.data.workspace,
          user: data.data.user
        });
      } else {
        console.log('❌ Email not found');
        setError('No account found with this email address.');
      }
    } catch (e) {
      console.error('❌ Error checking email:', e);
      setError(e.message || 'Failed to verify email');
    } finally {
      setBusy(false);
    }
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
            <Text style={{ fontSize: 22, fontWeight: "800", color: C.text, textAlign: "center" }}>Welcome back</Text>
            <Text style={{ fontSize: 14, color: C.muted, textAlign: "center", marginTop: 4, marginBottom: 22 }}>
              Enter your email to continue
            </Text>

            <LabeledField label="Email address" icon="mail-outline">
              <Input
                value={email}
                onChangeText={handleEmailChange}
                placeholder="you@company.com"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="username"
                returnKeyType="go"
                onSubmitEditing={handleContinue}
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
              onPress={handleContinue}
              loading={busy}
              disabled={!email.trim()}
              style={{ paddingVertical: 15, borderRadius: 12, marginTop: 4 }}
            />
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
