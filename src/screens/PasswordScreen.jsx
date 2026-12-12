import { useState, useEffect } from "react";
import { Image, KeyboardAvoidingView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/lib/auth";
import { Button, C, KeyboardScrollView, PasswordInput } from "@/components/ui";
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
  if (err?.includes("deactivated"))
    return "Your account has been deactivated. Contact your administrator.";
  return err;
};

export default function PasswordScreen({ route, navigation }) {
  const { email, workspace, user } = route.params || {};
  const { signIn, error: authError, clearError } = useAuth();
  
  // Debug log - check what params we received
  useEffect(() => {
    console.log('🎨 PasswordScreen mounted');
    console.log('📥 Route params received:', {
      hasParams: !!route.params,
      email: email || 'MISSING',
      workspace: workspace ? {
        name: workspace.name,
        subdomain: workspace.subdomain,
        logo: workspace.logo ? 'YES' : 'NO'
      } : 'MISSING',
      user: user || 'MISSING'
    });
    
    if (!email || !workspace) {
      console.error('❌ CRITICAL: Missing required params!');
      console.error('   This should NOT happen - params should be passed from EmailScreen');
    }
  }, []);
  
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState(null);
  const [busy, setBusy] = useState(false);

  const error = authError || localError;
  
  // Debug: Track error state
  useEffect(() => {
    console.log('⚠️ PasswordScreen error state:', {
      error: error || 'none',
      authError: authError || 'none',
      localError: localError || 'none',
      busy,
    });
  }, [error, authError, localError, busy]);

  // Clear errors when user starts typing (after error is shown)
  const handlePasswordChange = (text) => {
    setPassword(text);
    // Clear error when user modifies password after seeing error
    if (error && text !== password) {
      console.log('🧹 Clearing error because user is typing');
      clearError();
      setLocalError(null);
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  async function handleLogin() {
    if (!password) {
      setLocalError('Please enter your password');
      return;
    }

    console.log('🔵 Logging in with password...');
    setBusy(true);
    setLocalError(null);
    clearError();

    try {
      // Use signIn from auth context with the detected subdomain
      const err = await signIn(
        workspace.subdomain,
        email,
        password
      );

      console.log('🔄 SignIn returned:', err === null ? 'SUCCESS' : `ERROR: ${err}`);

      if (err) {
        console.error('❌ Login failed:', err);
        const friendlyError = friendly(err);
        console.log('📝 Setting error message:', friendlyError);
        
        // CRITICAL: Set busy to false BEFORE setting error
        // This prevents any state race conditions
        setBusy(false);
        
        // Set error with a small delay to ensure state is stable
        setTimeout(() => {
          setLocalError(friendlyError);
          console.log('✅ Error state set:', friendlyError);
        }, 10);
      } else {
        console.log('✅ Login successful!');
        // Keep busy=true, let App.jsx handle navigation
      }
    } catch (error) {
      console.error('❌ Unexpected error in handleLogin:', error);
      setBusy(false);
      setTimeout(() => {
        setLocalError('An unexpected error occurred. Please try again.');
      }, 10);
    }
  }

  const inputStyle = { paddingLeft: 42, paddingVertical: 13, borderRadius: 12, backgroundColor: "#F7F9FB" };

  if (!workspace) {
    return null;
  }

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
                onChangeText={handlePasswordChange}
                placeholder="Enter your password"
                autoComplete="password"
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={handleLogin}
                autoFocus
                style={inputStyle}
              />
            </LabeledField>

            {/* Error Display */}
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
                  marginTop: 10,
                }}
              >
                <Ionicons name="alert-circle-outline" size={18} color={C.danger} />
                <Text style={{ color: C.danger, fontSize: 13, flex: 1 }}>{error}</Text>
              </View>
            )}

            <Button
              title="Sign in"
              onPress={handleLogin}
              loading={busy}
              disabled={!password}
              style={{ paddingVertical: 15, borderRadius: 12, marginTop: 4 }}
            />
            
            {/* TEST BUTTON - Remove after testing */}
            {__DEV__ && (
              <Button
                title="🧪 Test Error Display"
                onPress={() => {
                  console.log('🧪 Test: Setting error directly');
                  setLocalError('This is a test error message!');
                  console.log('🧪 Test: Error set');
                }}
                style={{ 
                  paddingVertical: 10, 
                  borderRadius: 12, 
                  marginTop: 10,
                  backgroundColor: '#6B7280'
                }}
              />
            )}
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 22 }}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#64748B" />
            <Text style={{ color: "#94A3B8", fontSize: 12, textAlign: "center" }}>
              Your login is secure and encrypted
            </Text>
          </View>
        </KeyboardScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
