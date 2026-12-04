# ⚡ Quick Start Guide - AucWin Multi-Tenant App

## 🎯 Goal
App ko chalana aur test workspace mein login karna

## ⏱️ Time Required
5-10 minutes

---

## 📋 Step-by-Step Instructions

### Step 1: Setup ✅
```bash
# Terminal open karein aur navigate karein
cd AucwinMultiSaasApp

# Dependencies install karein
npm install
```

**Wait for:** Installation complete hone tak (2-3 minutes)

---

### Step 2: Start Development Server 🚀
```bash
npm start
```

**Result:** 
- Expo Dev Tools browser mein khulenge
- Terminal mein QR code dikhega
- Options milenge Android/iOS run karne ke liye

---

### Step 3: Choose Platform 📱

#### Option A: Android Device/Emulator
```bash
# New terminal window mein
npm run android
```

#### Option B: iOS Simulator (macOS only)
```bash
# New terminal window mein
npm run ios
```

#### Option C: Expo Go App (Physical Device)
1. Play Store/App Store se "Expo Go" install karein
2. QR code scan karein
3. App load hoga

---

### Step 4: Login Screen 🔐

App load hone ke baad login screen dikhai dega with 3 fields:

```
┌─────────────────────────────────────┐
│         AucWin Logo                 │
│                                     │
│  ┌───────────────────────────────┐ │
│  │ Welcome back                  │ │
│  │                               │ │
│  │ Workspace Subdomain           │ │
│  │ ┌───────────────────────────┐ │ │
│  │ │ aucwin-crm                │ │ │
│  │ └───────────────────────────┘ │ │
│  │                               │ │
│  │ Email                         │ │
│  │ ┌───────────────────────────┐ │ │
│  │ │ super_admin@aucwin.com    │ │ │
│  │ └───────────────────────────┘ │ │
│  │                               │ │
│  │ Password                      │ │
│  │ ┌───────────────────────────┐ │ │
│  │ │ ••••••••••                │ │ │
│  │ └───────────────────────────┘ │ │
│  │                               │ │
│  │    [    Sign in    ]          │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

### Step 5: Enter Test Credentials 🔑

**Option 1: AucWin CRM Workspace**
```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Workspace 1 (Primary)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Subdomain:  aucwin-crm

Email:      super_admin@aucwin.com

Password:   [Administrator se obtain karein]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Option 2: AucwinCompany Workspace**
```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Workspace 2 (Alternative)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Subdomain:  aucwincompany

Email:      super_admin@aucwincompany.com

Password:   [Administrator se obtain karein]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Important:** 
- Subdomain lowercase mein hona chahiye
- Email exactly copy karein
- Password administrator se milega
- Dono workspaces separately test kar sakte hain

---

### Step 6: Sign In ✨

1. "Sign in" button press karein
2. Wait for login process (1-2 seconds)

**Expected Results:**

#### ✅ Success Case:
```
→ Login successful
→ Token saved securely
→ Subdomain remembered
→ Dashboard loads
→ Super Admin permissions active
```

#### ❌ Error Cases:

**Error 1: Workspace not found**
```
Message: "This workspace doesn't exist. 
          Check your subdomain and try again."

Fix: Subdomain spelling check karein: aucwin-crm
```

**Error 2: Invalid credentials**
```
Message: "That email and password don't match. 
          Check both and try again."

Fix: Email aur password verify karein
```

**Error 3: Network error**
```
Message: "Network request failed"

Fix: Internet connection check karein
```

---

## 🎉 Success! What's Next?

### After Login You'll See:

```
Dashboard Screen
├── 📊 Statistics Cards
│   ├── Total Leads
│   ├── Active Clients
│   ├── Pending Tasks
│   └── This Month Revenue
│
├── 📈 Recent Activities
├── 📅 Upcoming Meetings
└── ⚡ Quick Actions
```

### Available Features:

1. **Leads Management** 📋
   - View all leads
   - Add new leads
   - Update lead status
   - Assign to team members

2. **Clients Management** 👥
   - Active clients list
   - Client details
   - Payment history
   - Documents

3. **Tasks & Follow-ups** ✅
   - Today's tasks
   - Upcoming follow-ups
   - Reminders
   - Calendar view

4. **Team Chat** 💬
   - Direct messages
   - Group channels
   - File sharing
   - Real-time updates

5. **Reports** 📊
   - Performance metrics
   - Team analytics
   - Revenue reports
   - Export options

6. **Settings** ⚙️
   - Profile management
   - Change password
   - Notifications
   - Workspace settings

---

## 🔄 Testing Multiple Features

### Test Workflow:

```bash
1. Login ✅
   ↓
2. View Dashboard ✅
   ↓
3. Navigate to Leads ✅
   ↓
4. Add a Test Lead ✅
   ↓
5. View Lead Details ✅
   ↓
6. Update Lead Status ✅
   ↓
7. Check Activity Log ✅
   ↓
8. Logout ✅
   ↓
9. Login Again ✅
   (Subdomain already filled!)
```

---

## 🚨 Troubleshooting

### App Not Starting?

```bash
# Clear cache and restart
expo start -c

# Or reinstall dependencies
rm -rf node_modules
npm install
npm start
```

### Can't Connect to Backend?

```bash
# Test backend directly
curl https://aucwinapis.auctech.ca/health

# Should return: {"status": "ok"}
```

### Login Button Disabled?

**Check:**
- [ ] Subdomain field filled?
- [ ] Email field filled?
- [ ] Password field filled?

All three fields must be filled!

---

## 📱 Testing on Different Platforms

### Android Testing
```bash
# Physical Device:
1. Enable USB Debugging
2. Connect via USB
3. Run: npm run android

# Emulator:
1. Open Android Studio
2. Start emulator
3. Run: npm run android
```

### iOS Testing (macOS only)
```bash
# Simulator:
1. Open Xcode
2. Install Command Line Tools
3. Run: npm run ios

# Physical Device:
Requires Apple Developer Account
```

### Web Testing
```bash
npm start
# Then press 'w' for web
```

---

## 🎓 Learning Resources

### Documentation Files:

| File | When to Read |
|------|--------------|
| `README_COMPLETE.md` | Complete overview chahiye |
| `TEST_CREDENTIALS.md` | Detailed credentials info |
| `TESTING_GUIDE.md` | Full testing scenarios |
| `ARCHITECTURE_FLOW.md` | Technical architecture |

### Key Concepts:

1. **Subdomain** = Workspace identifier
2. **Multi-tenant** = Multiple isolated workspaces
3. **JWT Token** = Authentication token
4. **x-workspace-id** = Header for routing

---

## ✅ Success Checklist

Before you're done:

- [ ] App successfully installed
- [ ] Development server running
- [ ] Login successful with test credentials
- [ ] Dashboard loaded
- [ ] Can navigate between screens
- [ ] Can see workspace data
- [ ] Logout working
- [ ] Re-login shows subdomain prefilled

---

## 🎯 Next Steps

### As a Developer:
1. Explore code in `src/` folder
2. Read `IMPLEMENTATION_SUMMARY.md`
3. Check `ARCHITECTURE_FLOW.md`
4. Review modified files

### As a Tester:
1. Follow `TESTING_GUIDE.md`
2. Test all scenarios
3. Report any issues
4. Document bugs

### As a User:
1. Read `README_SUBDOMAIN_LOGIN.md`
2. Learn features
3. Contact admin for password
4. Start using app

---

## 📞 Need Help?

### Quick Support:

**Can't Login?**
→ Check `TEST_CREDENTIALS.md`

**App Crashed?**
→ Check `TESTING_GUIDE.md` → Troubleshooting section

**Backend Error?**
→ Verify: https://aucwinapis.auctech.ca/health

**Other Issues?**
→ Email: super_admin@aucwin.com

---

## 🎉 Congratulations!

Aap successfully AucWin Multi-Tenant App chala liye!

**Time Taken:** ~5 minutes ✅  
**Status:** Ready to explore 🚀  
**Next:** Start testing features 📱

---

**Pro Tip:** Subdomain remember ho jata hai, so next time sirf email aur password chahiye! 💡

**Happy Testing! 🎊**
