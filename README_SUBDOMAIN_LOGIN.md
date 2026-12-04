# AucWin Multi-Tenant App - Subdomain Login

## 🎯 Overview

AucWin app ab multi-tenant system hai jahan har organization ka apna workspace hota hai. Login karne ke liye aapko apne organization ka **workspace subdomain** chahiye hoga.

## 📱 Login Kaise Karen

### Step 1: Workspace Subdomain
Pehle field mein apni organization ka subdomain enter karein.

**Example:**
- Agar aapki company "Acme Corporation" hai
- Aur workspace subdomain "acme-crm" hai
- To pehle field mein type karein: `acme-crm`

**Test Workspace:**
- Subdomain: `aucwin-crm`
- Status: Active ✅
- Software: CRM

### Step 2: Email Address
Apna email address enter karein jo administrator ne provide kiya hai.

**Example:** `john@acmecorp.com`

**Test Email:** `super_admin@aucwin.com`

### Step 3: Password
Apna password enter karein.

**Note:** Password administrator se obtain karein

### Step 4: Sign In
"Sign in" button press karein.

---

## 🧪 Testing Credentials

### Test Workspace Details
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [Administrator se contact karein]
Role:       Super Admin
Status:     Active ✅
```

**Note:** Complete test credentials ke liye `TEST_CREDENTIALS.md` file dekhen.

---

## ✨ Features

### 1. Remember Subdomain
- Pehli baar login karne ke baad, app aapka subdomain remember kar leta hai
- Agli baar login screen khulegi to subdomain already filled hoga
- Sirf email aur password enter karna hoga

### 2. Secure Login
- Aapka data encrypted form mein device pe store hota hai
- Har organization ka data completely isolated hai
- Aap sirf apne workspace ka data dekh sakte hain

### 3. Offline Support
- Ek baar login karne ke baad, app offline bhi kuch features use kar sakti hai
- Last loaded data cache mein rahta hai

---

## ❓ Common Questions

### Q: Mujhe subdomain kahan se milega?
**A:** Aapke organization ke IT administrator ya account owner se contact karein. Unhone workspace create karte waqt subdomain set kiya hoga.

### Q: Subdomain case-sensitive hai?
**A:** Nahi. Aap uppercase ya lowercase mein type kar sakte hain - app automatically lowercase mein convert kar degi.

### Q: Kya main multiple workspaces access kar sakta hun?
**A:** Haan, lekin ek time pe ek hi workspace login ho sakta hai. Different workspace access karne ke liye logout karke dusre subdomain se login karein.

### Q: Password bhool gaya?
**A:** "Forgot Password" option use karein (agar available hai) ya apne administrator se contact karein.

---

## 🚨 Error Messages

### "This workspace doesn't exist"
**Matlab:** Aapne jo subdomain enter kiya wo system mein registered nahi hai.
**Solution:** Subdomain spelling check karein ya administrator se confirm karein.

### "That email and password don't match"
**Matlab:** Email ya password galat hai.
**Solution:** 
- Check karein ki Caps Lock off hai
- Password carefully type karein
- Administrator se password reset request karein

### "This workspace is currently unavailable"
**Matlab:** Aapki organization ka workspace temporarily suspended hai.
**Solution:** Company administrator ya support team se contact karein.

---

## 🔒 Security Tips

1. **Password Strong Rakhein**: Minimum 8 characters, mix of letters, numbers
2. **Password Share Na Karein**: Har user ka apna account hona chahiye
3. **Public Devices Pe Logout Karein**: Shared devices use karne ke baad logout zaroor karein
4. **Subdomain Private Rakhein**: Company ka subdomain publicly share na karein

---

## 📞 Support

**Technical Issues:**
- Backend URL: `https://aucwinapis.auctech.ca`
- Status check: Backend accessible hai ya nahi

**Account Issues:**
- Apne organization ke administrator se contact karein
- Administrator hi users create aur manage karte hain

---

## 🎨 App Commands

### Development Mode
```bash
npm start
```

### Android pe Run Karein
```bash
npm run android
```

### iOS pe Run Karein (macOS only)
```bash
npm run ios
```

### Build for Production
```bash
# Android APK
npm run build:android:apk

# Android AAB (Play Store)
npm run build:android:aab

# iOS (macOS only)
npm run build:ios
```

---

## 📝 Notes

- Yeh app Expo-based React Native app hai
- Backend multi-tenant architecture use karta hai
- Har workspace ka dedicated database hai
- Complete data isolation ensure karta hai

---

## 🆕 Recent Updates

### Version 1.0.0
- ✅ Subdomain-based login implemented
- ✅ Remember subdomain feature
- ✅ Enhanced error messages
- ✅ Secure storage for credentials
- ✅ Multi-tenant workspace support

---

**Happy Working! 🚀**
