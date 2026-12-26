import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Platform } from "react-native";
import { loadToken, onTokenChange, setToken, setSubdomain, getSubdomain } from "./http";
import { getMe, login } from "./api";
import { clearCallTrackingSession } from "./callTracking";
import { registerForPushNotifications, unregisterPush } from "./notifications";

const Ctx = createContext(null);

// Auth states
const AUTH_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  AUTHENTICATED: 'authenticated',
  UNAUTHENTICATED: 'unauthenticated',
  LOGIN_ERROR: 'login_error', // ✅ New state for login failures
  ERROR: 'error',
};

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(AUTH_STATES.LOADING);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user profile from API
  const loadProfile = useCallback(async () => {
    try {
      console.log('📡 Loading profile from /api/auth/me...');
      const user = await getMe();
      console.log('✅ Profile loaded:', user.email);
      setProfile(user);
      setAuthState(AUTH_STATES.AUTHENTICATED);
      return user;
    } catch (e) {
      console.error('❌ Failed to load profile:', e);
      
      if (e.status === 403 && e.code === "inactive") {
        setProfile((p) => ({ ...(p || {}), is_active: false }));
        setAuthState(AUTH_STATES.ERROR);
        setError('Your account has been deactivated. Please contact your administrator.');
      } else if (e.status === 401) {
        // Token invalid - clear everything
        console.log('🔐 Token invalid, clearing auth state...');
        await setToken(null);
        await setSubdomain(null);
        setSession(null);
        setProfile(null);
        setAuthState(AUTH_STATES.UNAUTHENTICATED);
        setError('Session expired. Please login again.');
      } else {
        // Network error - keep cached profile if exists
        console.warn('⚠️ Network error, keeping cached profile');
        if (!profile) {
          setAuthState(AUTH_STATES.ERROR);
          setError('Unable to connect. Please check your internet connection.');
        }
      }
      return null;
    }
  }, []); // ✅ Remove 'profile' from dependencies to prevent infinite loop

  // Initialize auth state on mount
  useEffect(() => {
    let mounted = true;
    let initTimeout;
    
    (async () => {
      try {
        console.log('🔐 Initializing authentication...');
        console.log('📱 Platform:', Platform.OS);
        
        // Set timeout for initialization (20 seconds)
        initTimeout = setTimeout(() => {
          if (mounted && authState === AUTH_STATES.LOADING) {
            console.error('⏱️ Auth initialization timeout');
            setAuthState(AUTH_STATES.UNAUTHENTICATED);
            setLoading(false);
            setError('Connection timeout. Please check your internet and try again.');
          }
        }, 20000);
        
        const token = await loadToken();
        const savedSubdomain = getSubdomain();
        
        console.log('🔑 Token check:', {
          found: !!token,
          length: token?.length || 0,
          preview: token ? `${token.substring(0, 15)}...` : 'none'
        });
        console.log('🏢 Subdomain check:', {
          found: !!savedSubdomain,
          value: savedSubdomain || 'none'
        });
        
        if (token && savedSubdomain) {
          console.log('✅ Both token and subdomain found, attempting auto-login...');
          
          setSession({ token, subdomain: savedSubdomain });
          setAuthState(AUTH_STATES.LOADING);
          
          const user = await loadProfile();
          
          if (user && mounted) {
            console.log('✅ Auto-login successful:', user.email);
            
            // Register for push notifications after successful profile load
            registerForPushNotifications().catch((err) => {
              console.warn('⚠️ Push notification registration failed:', err);
            });
          } else if (mounted) {
            console.log('⚠️ Auto-login failed - profile not loaded');
          }
        } else {
          console.log('⚠️ Missing credentials:', {
            hasToken: !!token,
            hasSubdomain: !!savedSubdomain
          });
          
          if (mounted) {
            setAuthState(AUTH_STATES.UNAUTHENTICATED);
          }
        }
      } catch (e) {
        console.error('❌ Auth initialization error:', e);
        console.error('   Error details:', {
          message: e.message,
          status: e.status,
          code: e.code
        });
        
        if (mounted) {
          setAuthState(AUTH_STATES.ERROR);
          setError('Failed to initialize app. Please restart.');
        }
      } finally {
        if (mounted) {
          console.log('🏁 Auth initialization complete, setting loading = false');
          setLoading(false);
          if (initTimeout) clearTimeout(initTimeout);
        }
      }
    })();

    // Listen for token changes
    const unsubscribe = onTokenChange((newToken) => {
      console.log('🔔 Token changed:', {
        hasToken: !!newToken,
        preview: newToken ? `${newToken.substring(0, 15)}...` : 'none'
      });
      
      if (newToken) {
        setSession((prev) => ({ ...prev, token: newToken }));
      } else {
        console.log('🚪 Token cleared, logging out...');
        clearCallTrackingSession().catch(() => {});
        setSession(null);
        setProfile(null);
        setAuthState(AUTH_STATES.UNAUTHENTICATED);
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []); // ✅ Empty deps - run only once on mount

  // Sign in function
  const signIn = useCallback(async (subdomain, email, password) => {
    try {
      console.log('🔐 Signing in...');
      console.log('   Subdomain:', subdomain);
      console.log('   Email:', email);
      
      // ✅ Don't change authState to LOADING during login
      // Keep current state to prevent UI from unmounting
      // setAuthState(AUTH_STATES.LOADING);
      setError(null);

      console.log('📡 Calling login API...');
      // Call login API
      const res = await login(subdomain, email, password);
      
      console.log('📦 Raw response received:', JSON.stringify(res, null, 2));
      console.log('✅ Login response received');
      console.log('   Response type:', typeof res);
      console.log('   Has token?:', !!res?.token);
      console.log('   Has user?:', !!res?.user);
      console.log('   Token:', res?.token ? 'YES' : 'NO');
      console.log('   User:', res?.user?.email);
      
      if (!res || !res.token || !res.user) {
        console.error('❌ Invalid response structure:', res);
        throw new Error('Invalid response from server');
      }

      // Check if user is active
      if (res.user.is_active === false) {
        console.log('⚠️ User account inactive');
        setAuthState(AUTH_STATES.ERROR);
        setError('Your account has been deactivated. Please contact your administrator.');
        return 'Your account has been deactivated';
      }

      console.log('💾 Saving subdomain...');
      // Save subdomain first (login API already does this, but ensure it's set)
      await setSubdomain(subdomain);
      console.log('✅ Subdomain saved:', subdomain);

      console.log('💾 Saving token...');
      // Save token
      await setToken(res.token);
      console.log('✅ Token saved to storage');

      console.log('📝 Updating state...');
      
      // Merge workspace info into user profile
      // Force new object reference to trigger React re-render
      const profileWithWorkspace = {
        ...res.user,
        workspace: res.workspace ? { ...res.workspace } : null // Clone workspace too
      };
      
      console.log('👤 Profile with workspace:', JSON.stringify(profileWithWorkspace, null, 2));
      
      // Update state - setProfile will trigger re-render
      setProfile(profileWithWorkspace);
      setSession({ token: res.token, subdomain });
      setAuthState(AUTH_STATES.AUTHENTICATED);
      
      console.log('✅ Profile set:', profileWithWorkspace.email);
      console.log('✅ Workspace set:', profileWithWorkspace.workspace?.name);
      console.log('✅ Logo URL:', profileWithWorkspace.workspace?.logo);
      console.log('✅ Session set:', { hasToken: !!res.token, subdomain });
      console.log('✅ Auth state updated to AUTHENTICATED');

      // Register for push notifications in background
      registerForPushNotifications().catch((err) => {
        console.warn('⚠️ Push notification registration failed:', err);
      });

      console.log('🎉 Sign in complete!');
      return null; // Success
      
    } catch (e) {
      console.error('❌ Sign in error:', e);
      console.error('   Error type:', e.constructor.name);
      console.error('   Error message:', e.message);
      console.error('   Error stack:', e.stack);
      
      // ✅ Set to LOGIN_ERROR instead of UNAUTHENTICATED
      // This keeps navigation intact so user stays on PasswordScreen
      setAuthState(AUTH_STATES.LOGIN_ERROR);
      
      let errorMessage = 'Sign-in failed';
      
      if (e.message?.includes('Invalid login credentials')) {
        errorMessage = 'Invalid email or password';
      } else if (e.message?.includes('Workspace') && e.message?.includes('not found')) {
        errorMessage = 'Workspace not found. Please check your subdomain.';
      } else if (e.message?.includes('suspended') || e.message?.includes('deactivated')) {
        errorMessage = 'This workspace is currently unavailable.';
      } else if (e.message?.includes('Network request failed')) {
        errorMessage = 'Network error. Please check your internet connection.';
      } else if (e.message) {
        errorMessage = e.message;
      }
      
      setError(errorMessage);
      return errorMessage;
    }
  }, []);

  // Sign out function
  const signOut = useCallback(async () => {
    try {
      console.log('🚪 Signing out...');
      console.log('   Current state:', {
        authState,
        hasSession: !!session,
        hasProfile: !!profile
      });
      
      setAuthState(AUTH_STATES.LOADING);
      console.log('✅ Auth state set to LOADING');
      
      // Stop tracking and discard pending calls before changing workspace/session.
      await clearCallTrackingSession();
      // Unregister push notifications
      console.log('📱 Unregistering push notifications...');
      await unregisterPush().catch((err) => {
        console.warn('⚠️ Push unregister failed:', err);
      });
      console.log('✅ Push unregistered');
      
      // Clear token and subdomain
      console.log('🗑️ Clearing token and subdomain...');
      await setToken(null);
      console.log('✅ Token cleared');
      await setSubdomain(null);
      console.log('✅ Subdomain cleared');
      
      // Clear state
      console.log('🧹 Clearing app state...');
      setSession(null);
      setProfile(null);
      setError(null);
      setAuthState(AUTH_STATES.UNAUTHENTICATED);
      
      console.log('✅ Sign out complete');
      console.log('   New state:', {
        authState: AUTH_STATES.UNAUTHENTICATED,
        hasSession: false,
        hasProfile: false
      });
    } catch (e) {
      console.error('❌ Sign out error:', e);
      console.error('   Error type:', e.constructor.name);
      console.error('   Error message:', e.message);
      
      // Force cleanup even on error
      console.log('⚠️ Force cleanup due to error...');
      setSession(null);
      setProfile(null);
      setAuthState(AUTH_STATES.UNAUTHENTICATED);
      console.log('✅ Force cleanup complete');
    }
  }, [authState, session, profile]);

  // Refresh profile function
  const refreshProfile = useCallback(async () => {
    if (session && authState === AUTH_STATES.AUTHENTICATED) {
      await loadProfile();
    }
  }, [session, authState, loadProfile]);

  // Switch workspace function
  const switchWorkspace = useCallback(async (newSubdomain, email, password) => {
    console.log('🔄 Switching workspace to:', newSubdomain);
    
    // Sign out first
    await signOut();
    
    // Small delay to ensure cleanup
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Sign in to new workspace
    return await signIn(newSubdomain, email, password);
  }, [signOut, signIn]);

  const value = {
    // State
    authState,
    session,
    profile,
    loading,
    error,
    
    // Computed
    isAuthenticated: authState === AUTH_STATES.AUTHENTICATED && !!session && !!profile,
    isLoading: authState === AUTH_STATES.LOADING || loading,
    isAdmin: profile?.role === "admin" || profile?.role === "super_admin",
    isOwner: profile?.is_owner === true,
    currentWorkspace: session?.subdomain,
    
    // Methods
    signIn,
    signOut,
    refreshProfile,
    switchWorkspace,
    clearError: () => setError(null),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const context = useContext(Ctx);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
