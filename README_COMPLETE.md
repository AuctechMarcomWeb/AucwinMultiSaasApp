# AucWin Multi-Tenant CRM App - Complete Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Test Credentials](#test-credentials)
3. [Quick Start](#quick-start)
4. [Features](#features)
5. [Architecture](#architecture)
6. [Documentation](#documentation)
7. [Support](#support)

---

## 🎯 Overview

AucWin Multi-Tenant CRM App ek React Native (Expo) based mobile application hai jo multi-tenant architecture support karta hai. Har organization ka apna isolated workspace hota hai with dedicated database.

**Key Highlights:**
- ✅ Subdomain-based workspace identification
- ✅ Complete data isolation per workspace
- ✅ Secure credential storage
- ✅ Remember workspace feature
- ✅ Enhanced error handling
- ✅ Production-ready implementation

---

## 🔐 Test Credentials

### Primary Test Workspace

```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  AucWin CRM - Test Workspace
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 Subdomain:       aucwin-crm
📧 Email:           super_admin@aucwin.com
🔑 Password:        [Administrator se obtain karein]
👤 Role:            Super Admin
✅ Status:          Active
💾 Database:        Custom DB configured
📅 Registered:      30 November 2026
🏢 Company:         AucWin CRM
🌐 Backend URL:     https://aucwinapis.auctech.ca

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Quick Login Test

```bash
# Step 1: Start the app
cd AucwinMultiSaasApp
npm start

# Step 2: Login screen pe enter karein
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [admin password]

# Step 3: Sign In button press karein
Expected: Dashboard load hoga with Super Admin access
```

**📄 Detailed Credentials:** See `TEST_CREDENTIALS.md`

---

## 🚀 Quick Start

### Prerequisites
```bash
Node.js >= 18
npm or yarn
Expo CLI
Android Studio / Xcode (for native builds)
```

### Installation

```bash
# 1. Navigate to project
cd AucwinMultiSaasApp

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Run on specific platform
npm run android   # Android device/emulator
npm run ios      # iOS simulator (macOS only)
```

### Environment Setup

Check `.env` file:
```env
EXPO_PUBLIC_API_URL=https://aucwinapis.auctech.ca
```

---

## ✨ Features

### 1. Subdomain-Based Login
- User enters workspace subdomain
- Backend routes to correct database
- Complete workspace isolation

### 2. Remember Workspace
- Last used subdomain is saved
- Next login prefills subdomain
- Cleared on logout for security

### 3. Multi-Tenant Support
- Each workspace has dedicated database
- Users see only their workspace data
- No data leakage between workspaces

### 4. Secure Storage
- Token stored in expo-secure-store (mobile)
- Subdomain encrypted on device
- AsyncStorage fallback for web

### 5. Enhanced Error Handling
- User-friendly error messages
- Workspace not found
- Invalid credentials
- Network errors
- Suspended workspace alerts

### 6. Super Admin Features
- Full system access
- User management
- Workspace settings
- Impersonate users
- All reports & analytics

---

## 🏗️ Architecture

### System Flow

```
Mobile App                    Backend                    Database
    │                           │                           │
    │  Login with subdomain     │                           │
    ├──────────────────────────▶│                           │
    │  x-workspace-id header    │                           │
    │                           │  Find workspace           │
    │                           ├──────────────────────────▶│
    │                           │                           │
    │                           │  Connect to workspace DB  │
    │                           ├──────────────────────────▶│
    │                           │                           │
    │  JWT Token + User Data    │  Authenticate user        │
    │◀──────────────────────────┤◀──────────────────────────┤
    │                           │                           │
    │  Store token & subdomain  │                           │
    ├─────────┐                 │                           │
    │         │                 │                           │
    │◀────────┘                 │                           │
    │                           │                           │
    │  Subsequent API calls     │                           │
    │  with x-workspace-id      │                           │
    ├──────────────────────────▶│  Route to correct DB      │
    │                           ├──────────────────────────▶│
    │                           │                           │
```

### Data Isolation

```
Main Database
└── workspaces collection
    ├── workspace-1 → aucwin-crm → Dedicated MongoDB 1
    ├── workspace-2 → demo-crm   → Dedicated MongoDB 2
    └── workspace-3 → test-crm   → Dedicated MongoDB 3

Each workspace has:
- users
- leads
- clients
- tasks
- documents
- payments
- chat
```

---

## 📚 Documentation

### For Developers

| Document | Purpose |
|----------|---------|
| `SUBDOMAIN_LOGIN_CHANGES.md` | Technical implementation details |
| `IMPLEMENTATION_SUMMARY.md` | Quick reference for code changes |
| `ARCHITECTURE_FLOW.md` | System architecture & diagrams |
| `DEPLOYMENT_CHECKLIST.md` | Production deployment guide |

### For Testers

| Document | Purpose |
|----------|---------|
| `TESTING_GUIDE.md` | Test cases & scenarios |
| `TEST_CREDENTIALS.md` | Test workspace credentials |

### For Users

| Document | Purpose |
|----------|---------|
| `README_SUBDOMAIN_LOGIN.md` | User login instructions (Hindi) |
| `README_COMPLETE.md` | Complete guide (this file) |

---

## 🧪 Testing

### Manual Testing Checklist

```bash
✅ Login Tests
  ├── Valid credentials → Success
  ├── Invalid subdomain → Proper error
  ├── Wrong password → Proper error
  ├── Empty fields → Button disabled
  └── Suspended workspace → Access denied

✅ Persistence Tests
  ├── Subdomain remembered after restart
  ├── Token persists on app relaunch
  └── Logout clears all data

✅ Multi-Workspace Tests
  ├── Switch between workspaces
  ├── Data isolation verified
  └── No data leakage

✅ API Tests
  ├── x-workspace-id header sent
  ├── Token in Authorization header
  └── Correct workspace data received
```

### Automated Testing (Future)

```bash
# Unit tests
npm test

# E2E tests (when configured)
npm run test:e2e
```

---

## 📱 Build Commands

### Development
```bash
npm start              # Start Expo dev server
npm run android        # Run on Android
npm run ios           # Run on iOS
```

### Production
```bash
npm run build:android:apk    # Android APK
npm run build:android:aab    # Android AAB (Play Store)
npm run build:ios           # iOS build
```

---

## 🔒 Security

### Implemented Security Features

1. **Secure Storage**
   - Token encrypted on device
   - Subdomain stored securely
   - No plaintext credentials

2. **Data Isolation**
   - Workspace-specific databases
   - No cross-workspace queries
   - Backend enforces isolation

3. **Authentication**
   - JWT-based auth
   - Token expiry (7 days)
   - Logout clears all data

4. **Network Security**
   - HTTPS only
   - SSL/TLS encryption
   - Secure backend connection

---

## 📞 Support

### Quick Links

| Resource | URL/Contact |
|----------|-------------|
| Backend API | https://aucwinapis.auctech.ca |
| Health Check | https://aucwinapis.auctech.ca/health |
| Super Admin Email | super_admin@aucwin.com |
| Technical Support | [Contact Administrator] |

### Common Issues & Solutions

#### Issue: "Workspace not found"
**Solution:**
1. Check subdomain spelling: `aucwin-crm` (lowercase)
2. Verify workspace exists in backend
3. Contact administrator

#### Issue: "Invalid credentials"
**Solution:**
1. Verify email is correct
2. Check Caps Lock is off
3. Request password reset from admin

#### Issue: App won't start
**Solution:**
1. Run `npm install` again
2. Clear cache: `expo start -c`
3. Check Node.js version >= 18

#### Issue: Can't connect to backend
**Solution:**
1. Check internet connection
2. Verify backend is running
3. Test backend URL in browser

---

## 🎓 User Roles & Permissions

### Super Admin
- ✅ All permissions
- ✅ User management
- ✅ Workspace configuration
- ✅ Impersonate users
- ✅ System settings

### Admin
- ✅ Team management
- ✅ Lead/Client CRUD
- ✅ Reports (team level)
- ❌ Cannot manage super admins
- ❌ No billing access

### Employee
- ✅ Assigned leads only
- ✅ Own tasks & clients
- ✅ Personal dashboard
- ❌ No team data access
- ❌ No admin features

---

## 🗂️ Project Structure

```
AucwinMultiSaasApp/
├── src/
│   ├── screens/
│   │   └── LoginScreen.jsx          # Subdomain + login form
│   ├── lib/
│   │   ├── auth.jsx                 # Auth context & provider
│   │   ├── http.js                  # API client with headers
│   │   └── api.js                   # API endpoints
│   ├── components/
│   └── ...
├── .env                              # Environment variables
├── package.json
├── README_COMPLETE.md               # This file
├── TEST_CREDENTIALS.md              # Test credentials
├── TESTING_GUIDE.md                 # Testing instructions
├── SUBDOMAIN_LOGIN_CHANGES.md       # Technical changes
└── DEPLOYMENT_CHECKLIST.md          # Deployment guide
```

---

## 🚦 Status & Health

### Current Status

```
✅ Feature: Subdomain Login
✅ Status: Production Ready
✅ Backend: Active & Accessible
✅ Test Workspace: Available
✅ Documentation: Complete
```

### Health Checks

```bash
# Backend health
curl https://aucwinapis.auctech.ca/health

# Workspace check
curl -H "x-workspace-id: aucwin-crm" \
     https://aucwinapis.auctech.ca/api/auth/me
```

---

## 📈 Version History

### Version 1.0.0 (Current)
- ✅ Subdomain-based login implemented
- ✅ Multi-tenant support
- ✅ Remember workspace feature
- ✅ Enhanced error messages
- ✅ Secure storage
- ✅ Complete documentation

### Planned Features
- 🔄 Switch workspace without logout
- 🔄 Recent workspaces list
- 🔄 QR code login
- 🔄 Biometric authentication
- 🔄 Offline mode enhancements

---

## 🤝 Contributing

For contributions or bug reports:
1. Create detailed issue description
2. Include steps to reproduce
3. Provide error logs if applicable
4. Contact development team

---

## 📄 License

[Your License Information]

---

## 🎉 Quick Reference

### Login in 3 Steps
```
1. Subdomain: aucwin-crm
2. Email: super_admin@aucwin.com
3. Password: [from admin]
```

### Need Help?
- 📖 Read `TESTING_GUIDE.md`
- 🔐 Check `TEST_CREDENTIALS.md`
- 🏗️ View `ARCHITECTURE_FLOW.md`
- 📧 Contact: super_admin@aucwin.com

---

**Last Updated:** December 2024  
**Version:** 1.0.0  
**Status:** Production Ready ✅

**Happy Coding! 🚀**
