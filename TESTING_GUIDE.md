# Subdomain Login Testing Guide

## Prerequisites
1. Backend running hai: `https://aucwinapis.auctech.ca`
2. Backend mein ek workspace registered hai with subdomain
3. Workspace mein ek user account hai

## Setup Steps

### 1. Install Dependencies
```bash
cd AucwinMultiSaasApp
npm install
```

### 2. Verify Environment
Check `.env` file:
```bash
EXPO_PUBLIC_API_URL=https://aucwinapis.auctech.ca
```

### 3. Start Development Server
```bash
npm start
```

## Testing Login

### Available Test Credentials

#### Workspace: AucWin CRM
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [Administrator se milega]
Role:       Super Admin
Status:     Active ✅
Database:   Custom DB configured
```

**Note:** Complete credentials details ke liye `TEST_CREDENTIALS.md` file check karein.

---

### Test Case 1: Valid Login
**Input:**
- Subdomain: `aucwin-crm`
- Email: `super_admin@aucwin.com`
- Password: [valid password]

**Expected Result:**
- Login successful
- User profile load hota hai
- Dashboard screen dikhai deta hai
- Subdomain secure storage mein save hota hai
- Super Admin role ke saath full access

### Test Case 2: Invalid Subdomain
**Input:**
- Subdomain: `non-existent-workspace`
- Email: `super_admin@aucwin.com`
- Password: [valid password]

**Expected Result:**
- Error: "Workspace 'non-existent-workspace' not found"
- Status code: 404
- Friendly message: "This workspace doesn't exist. Check your subdomain and try again."

### Test Case 3: Wrong Credentials
**Input:**
- Subdomain: `aucwin-crm`
- Email: `wrong@example.com`
- Password: `wrongpassword`

**Expected Result:**
- Error: "Invalid login credentials"
- Friendly message: "That email and password don't match. Check both and try again."

### Test Case 4: Empty Fields
**Input:**
- Leave any field empty

**Expected Result:**
- Sign in button remains disabled
- No API call is made

### Test Case 5: Inactive Workspace
**Input:**
- Valid credentials but workspace is_active = false

**Expected Result:**
- Error: "This workspace has been suspended. Contact support."
- Status code: 403

## Verifying Subdomain Persistence

### After Successful Login:
1. Close the app completely
2. Reopen the app
3. User should still be logged in (token aur subdomain dono persist hain)
4. All API calls automatically correct workspace ka data fetch karenge

### After Logout:
1. Logout button click karo
2. Token aur subdomain dono clear ho jayenge
3. Login screen pe redirect hoga
4. User ko dobara subdomain, email, password enter karna hoga

## Debugging

### Check Network Calls
React Native Debugger ya Chrome DevTools se network tab dekho:
- Login request mein `x-workspace-id` header hai ya nahi
- Subsequent API calls mein bhi header hai ya nahi

### Check Storage
```javascript
// AsyncStorage check karne ke liye (development mein)
import AsyncStorage from '@react-native-async-storage/async-storage';

// Keys
const TOKEN_KEY = "harbour.token";
const SUBDOMAIN_KEY = "harbour.subdomain";

// Values dekhne ke liye
AsyncStorage.getItem(TOKEN_KEY).then(console.log);
AsyncStorage.getItem(SUBDOMAIN_KEY).then(console.log);
```

### Common Issues

#### Issue 1: "Workspace not found"
**Solution:** Backend mein workspace create karna hoga with correct subdomain

#### Issue 2: Headers not sent
**Solution:** Check `http.js` - `request()` function mein `x-workspace-id` header properly add ho raha hai ya nahi

#### Issue 3: Subdomain not persisting
**Solution:** `loadToken()` function mein subdomain load ho raha hai ya nahi check karo

## Production Testing

### Before Production Deployment:
1. Backend URL production URL se replace karo
2. Test karo ki SSL/HTTPS properly work kar raha hai
3. Different workspaces ke sath login test karo
4. Concurrent users (different subdomains) test karo

### Security Checklist:
- [ ] Subdomain secure storage mein hai
- [ ] Token secure storage mein hai
- [ ] Logout properly clear karta hai
- [ ] Invalid subdomain pe proper error
- [ ] Inactive workspace pe access denied
- [ ] API calls mein correct workspace-id bhej rahe hain
