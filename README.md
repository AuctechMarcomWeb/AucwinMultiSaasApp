# 🏢 AucWin Multi-Tenant CRM Mobile App

> Subdomain-based multi-tenant CRM application built with React Native & Expo

[![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)]()
[![React Native](https://img.shields.io/badge/React%20Native-0.88.0-blue)]()
[![Expo](https://img.shields.io/badge/Expo-~58.0.0-black)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

---

## 🎯 Overview

AucWin Multi-Tenant CRM App enables organizations to manage their customer relationships through isolated workspaces. Each workspace operates independently with its own dedicated database, ensuring complete data isolation and security.

### Key Features

✨ **Multi-Tenant Architecture**
- Subdomain-based workspace identification
- Dedicated database per workspace
- Complete data isolation

🔐 **Secure Authentication**
- JWT-based authentication
- Secure credential storage (expo-secure-store)
- Remember workspace feature

📱 **Cross-Platform**
- iOS & Android support
- Responsive design
- Native performance

🎨 **Rich Features**
- Lead & Client Management
- Task & Follow-up System
- Team Chat
- Document Management
- Payment Tracking
- Reports & Analytics

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- npm or yarn
- Expo CLI
- Android Studio / Xcode (for native builds)

### Installation

```bash
# Clone or navigate to project
cd AucwinMultiSaasApp

# Install dependencies
npm install

# Start development server
npm start
```

### Test Login

**Option 1: Primary Workspace**
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [Contact Administrator]
```

**Option 2: Alternative Workspace**
```
Subdomain:  aucwincompany
Email:      super_admin@aucwincompany.com
Password:   [Contact Administrator]
```

📖 **Full Guide:** See [QUICK_START.md](./QUICK_START.md)  
🔐 **All Credentials:** See [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)

---

## 📚 Documentation

### 🎯 Start Here
- **[QUICK_START.md](./QUICK_START.md)** - Get up and running in 5 minutes
- **[README_COMPLETE.md](./README_COMPLETE.md)** - Complete system overview

### 🔐 Credentials & Testing
- **[CREDENTIALS_SUMMARY.md](./CREDENTIALS_SUMMARY.md)** - Quick credentials reference ⭐
- **[TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)** - Detailed test workspace info
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Comprehensive testing scenarios

### 💻 Technical Docs
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Code changes reference
- **[SUBDOMAIN_LOGIN_CHANGES.md](./SUBDOMAIN_LOGIN_CHANGES.md)** - Detailed implementation
- **[ARCHITECTURE_FLOW.md](./ARCHITECTURE_FLOW.md)** - System architecture & diagrams

### 🚢 Deployment
- **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Production deployment guide

### 👥 Users
- **[README_SUBDOMAIN_LOGIN.md](./README_SUBDOMAIN_LOGIN.md)** - User guide (Hindi)

### 📋 Index
- **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - Complete docs navigation

---

## 🏗️ Architecture

```
Mobile App                 Backend                  Databases
    │                        │                          │
    │  x-workspace-id        │                          │
    ├───────────────────────▶│                          │
    │  subdomain: aucwin-crm │                          │
    │                        │   Route to Workspace    │
    │                        ├─────────────────────────▶│
    │                        │   aucwin-crm DB         │
    │                        │                          │
    │  JWT Token + Data      │   User authenticated    │
    │◀───────────────────────┤◀─────────────────────────┤
    │                        │                          │
```

### Tech Stack

**Frontend:**
- React Native 0.88.0
- Expo ~58.0.0
- React Navigation 7.x
- TanStack Query (React Query)
- Socket.io Client

**Backend:**
- Node.js + Express
- MongoDB (Multi-tenant)
- JWT Authentication
- Socket.io

**Storage:**
- expo-secure-store (Mobile)
- AsyncStorage (Web)

---

## 📱 Available Commands

```bash
# Development
npm start              # Start Expo dev server
npm run android        # Run on Android
npm run ios           # Run on iOS (macOS only)

# Production Builds
npm run build:android:apk    # Android APK
npm run build:android:aab    # Android AAB (Play Store)
npm run build:ios           # iOS build
```

---

## 🔐 Security

### Implemented Features
- ✅ Secure token storage (expo-secure-store)
- ✅ Encrypted subdomain storage
- ✅ HTTPS-only communication
- ✅ JWT-based authentication
- ✅ Workspace-level data isolation
- ✅ No cross-workspace data access

### Best Practices
- Tokens expire after 7 days
- Logout clears all stored credentials
- Backend enforces workspace isolation
- Each workspace has dedicated database

---

## 🧪 Testing

### Quick Test
```bash
# Start app
npm start

# Login with test credentials
Subdomain: aucwin-crm
Email: super_admin@aucwin.com
Password: [from admin]
```

### Test Scenarios
- ✅ Valid login → Dashboard loads
- ✅ Invalid subdomain → Proper error
- ✅ Wrong credentials → User-friendly message
- ✅ Subdomain persistence → Remembered on restart
- ✅ Multi-workspace → Switch between workspaces
- ✅ API calls → x-workspace-id header included

📖 **Full Testing Guide:** [TESTING_GUIDE.md](./TESTING_GUIDE.md)

---

## 👥 User Roles

### Super Admin
- Full system access
- User management
- Workspace configuration
- All reports & analytics

### Admin
- Team management
- Lead & client operations
- Team-level reports
- Limited settings access

### Employee
- Assigned leads only
- Personal tasks & clients
- Own dashboard
- No admin features

---

## 🌐 Backend Integration

### API Base URL
```
https://aucwinapis.auctech.ca
```

### Authentication Flow
```javascript
POST /api/auth/login
Headers: {
  'Content-Type': 'application/json',
  'x-workspace-id': 'aucwin-crm'
}
Body: {
  email: 'super_admin@aucwin.com',
  password: 'your_password'
}
```

### Workspace Middleware
- Reads `x-workspace-id` header
- Routes to correct workspace database
- Validates workspace status
- Enforces data isolation

---

## 📊 Project Structure

```
AucwinMultiSaasApp/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.jsx         # Subdomain + login
│   │   ├── DashboardScreen.jsx
│   │   └── ...
│   ├── lib/
│   │   ├── auth.jsx                # Auth context
│   │   ├── http.js                 # API client
│   │   └── api.js                  # API endpoints
│   ├── components/
│   │   └── ui/
│   └── ...
├── assets/
├── .env                            # Environment config
├── package.json
├── app.json
└── Documentation/
    ├── README.md                   # This file
    ├── QUICK_START.md
    ├── TEST_CREDENTIALS.md
    └── ...
```

---

## 🔄 Version History

### Version 1.0.0 (Current)
- ✅ Subdomain-based login implemented
- ✅ Multi-tenant workspace support
- ✅ Remember workspace feature
- ✅ Enhanced error handling
- ✅ Secure credential storage
- ✅ Complete documentation

### Planned Features
- 🔄 Switch workspace without logout
- 🔄 Recent workspaces list
- 🔄 QR code login
- 🔄 Biometric authentication
- 🔄 Offline mode enhancements

---

## 🤝 Contributing

### For Developers
1. Read [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
2. Review [ARCHITECTURE_FLOW.md](./ARCHITECTURE_FLOW.md)
3. Follow existing code patterns
4. Test thoroughly before PR

### For Testers
1. Follow [TESTING_GUIDE.md](./TESTING_GUIDE.md)
2. Use credentials from [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)
3. Report issues with detailed steps
4. Include error logs

---

## 📞 Support

### Documentation
- **Quick Start:** [QUICK_START.md](./QUICK_START.md)
- **Complete Guide:** [README_COMPLETE.md](./README_COMPLETE.md)
- **All Docs:** [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)

### Technical Support
- **Backend:** https://aucwinapis.auctech.ca
- **Health Check:** https://aucwinapis.auctech.ca/health
- **Admin Contact:** super_admin@aucwin.com

### Common Issues
- **Can't login?** → Check [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)
- **App crashed?** → See [TESTING_GUIDE.md](./TESTING_GUIDE.md) troubleshooting
- **Backend error?** → Verify backend accessibility

---

## 📄 License

[Your License Here]

---

## 🎉 Acknowledgments

Built with:
- React Native & Expo
- Express.js
- MongoDB
- Socket.io
- And many other amazing open source libraries

---

## 🚀 Get Started Now!

### 3 Simple Steps:

1. **Install**
   ```bash
   npm install
   ```

2. **Start**
   ```bash
   npm start
   ```

3. **Login** (Choose one workspace)
   
   **Option A:**
   ```
   Subdomain: aucwin-crm
   Email: super_admin@aucwin.com
   Password: [from admin]
   ```
   
   **Option B:**
   ```
   Subdomain: aucwincompany
   Email: super_admin@aucwincompany.com
   Password: [from admin]
   ```

📖 **Need Help?** → [QUICK_START.md](./QUICK_START.md)  
🔐 **All Credentials?** → [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)

---

<div align="center">

**Made with ❤️ for Multi-Tenant CRM**

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)
![Last Updated](https://img.shields.io/badge/updated-December%202024-blue)

[Documentation](./DOCUMENTATION_INDEX.md) • [Quick Start](./QUICK_START.md) • [Testing](./TESTING_GUIDE.md) • [Deployment](./DEPLOYMENT_CHECKLIST.md)

</div>
