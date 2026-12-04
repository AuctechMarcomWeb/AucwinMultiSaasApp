# 🔐 Quick Credentials Reference

## Test Workspaces for Mobile App Login

---

## 📱 Workspace 1: AucWin CRM (Primary)

```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    AUCWIN CRM WORKSPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 Mobile App Login:
   ├─ Subdomain:    aucwin-crm
   ├─ Email:        super_admin@aucwin.com
   ├─ Password:     [Contact Administrator]
   └─ Role:         Super Admin

📊 Workspace Info:
   ├─ Company:      AucWin CRM
   ├─ Status:       Active ✅
   ├─ Software:     CRM
   ├─ Database:     Custom DB configured
   └─ Registered:   30 November 2026

🌐 URLs:
   ├─ Backend API:  https://aucwinapis.auctech.ca
   └─ Health:       https://aucwinapis.auctech.ca/health

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 📱 Workspace 2: AucwinCompany

```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                 AUCWINCOMPANY WORKSPACE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 Mobile App Login:
   ├─ Subdomain:    aucwincompany
   ├─ Email:        super_admin@aucwincompany.com
   ├─ Password:     [Contact Administrator]
   └─ Role:         Super Admin

📊 Workspace Info:
   ├─ Company:      AucwinCompany
   ├─ Status:       Active ✅
   ├─ Software:     CRM
   ├─ Database:     Custom DB configured
   └─ Registered:   30 November 2026

🌐 URLs:
   ├─ Backend API:  https://aucwinapis.auctech.ca
   ├─ Health:       https://aucwinapis.auctech.ca/health
   └─ Management:   http://localhost:5181/app-management/details/6b0d4a38f1bdacb429deb542

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🖥️ Platform Admin Panel

```plaintext
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              ADMIN MANAGEMENT PORTAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌐 Portal URLs:
   ├─ Main Dashboard:    http://localhost:5181
   ├─ App Management:    http://localhost:5181/app-management
   ├─ AucWin CRM:        http://localhost:5181/app-management/details/[workspace-id]
   └─ AucwinCompany:     http://localhost:5181/app-management/details/6b0d4a38f1bdacb429deb542

🔐 Platform Login:
   ├─ Email:        [Platform Super Admin Email]
   └─ Password:     [Platform Admin Password]

📊 Available Features:
   ├─ View all workspaces
   ├─ Create new workspaces
   ├─ Manage subscriptions
   ├─ Configure databases
   ├─ Monitor workspace status
   └─ User management

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 📋 Quick Copy-Paste for Testing

### Test Workspace 1 (Primary)
```
Subdomain: aucwin-crm
Email: super_admin@aucwin.com
Password: [Ask Admin]
```

### Test Workspace 2 (Alternative)
```
Subdomain: aucwincompany
Email: super_admin@aucwincompany.com
Password: [Ask Admin]
```

---

## 🔄 Multi-Workspace Testing Flow

### Step 1: Login to First Workspace
```bash
1. Open app
2. Enter: aucwin-crm
3. Enter: super_admin@aucwin.com
4. Enter: [password]
5. Click: Sign in
✅ Dashboard loads with aucwin-crm data
```

### Step 2: Logout
```bash
1. Go to Profile/Settings
2. Click: Logout
3. Confirm logout
✅ Redirected to login screen
```

### Step 3: Login to Second Workspace
```bash
1. Login screen appears
2. Enter: aucwincompany
3. Enter: super_admin@aucwincompany.com
4. Enter: [password]
5. Click: Sign in
✅ Dashboard loads with aucwincompany data
```

### Step 4: Verify Data Isolation
```bash
✅ Leads from first workspace NOT visible
✅ Clients from first workspace NOT visible
✅ Completely separate data
✅ No data mixing between workspaces
```

---

## 🎯 Testing Checklist

### Before Testing:
- [ ] Backend accessible: https://aucwinapis.auctech.ca/health
- [ ] Workspace exists in admin panel
- [ ] Database configured for workspace
- [ ] User accounts created
- [ ] Passwords obtained from admin

### During Testing:
- [ ] Can login with subdomain + credentials
- [ ] Dashboard loads successfully
- [ ] Can navigate between screens
- [ ] Can view workspace-specific data
- [ ] Can logout successfully
- [ ] Subdomain remembered after logout

### After Testing:
- [ ] Verified data isolation
- [ ] No errors in console
- [ ] API calls working properly
- [ ] x-workspace-id header present
- [ ] Token stored securely

---

## 🚨 Important Security Notes

### DO:
- ✅ Store passwords securely
- ✅ Use strong passwords (8+ characters)
- ✅ Logout from shared devices
- ✅ Change default passwords
- ✅ Keep credentials confidential

### DON'T:
- ❌ Share passwords publicly
- ❌ Use same password for multiple workspaces
- ❌ Hardcode passwords in code
- ❌ Commit passwords to git
- ❌ Share credentials in screenshots

---

## 📞 Get Passwords

### Method 1: Contact Administrator
```
Email: [Admin Email]
Request: Password for super_admin@aucwin.com
```

### Method 2: Admin Panel
```
1. Login to: http://localhost:5181
2. Navigate to: User Management
3. Find: super_admin@aucwin.com
4. Reset password or view details
```

### Method 3: Database Direct (Dev Only)
```
⚠️ Only for development/testing
Contact backend team for direct database access
```

---

## 🔧 Backend API Testing

### Test API Directly (Without App)

**Login Request:**
```bash
curl -X POST https://aucwinapis.auctech.ca/api/auth/login \
  -H "Content-Type: application/json" \
  -H "x-workspace-id: aucwin-crm" \
  -d '{
    "email": "super_admin@aucwin.com",
    "password": "your_password"
  }'
```

**Expected Response:**
```json
{
  "statusCode": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "email": "super_admin@aucwin.com",
      "full_name": "Super Admin",
      "role": "super_admin",
      "is_active": true
    }
  },
  "message": "Login successful"
}
```

---

## 📊 Workspace Comparison

| Feature | aucwin-crm | aucwincompany |
|---------|------------|---------------|
| **Subdomain** | aucwin-crm | aucwincompany |
| **Email** | super_admin@aucwin.com | super_admin@aucwincompany.com |
| **Status** | Active ✅ | Active ✅ |
| **Database** | Custom DB | Custom DB |
| **Management URL** | Available | http://localhost:5181/.../6b0d4a38f1bdacb429deb542 |
| **Created** | 30 Nov 2026 | 30 Nov 2026 |
| **Software** | CRM | CRM |

---

## 💡 Pro Tips

### Tip 1: Remember Subdomain
```
✅ App automatically remembers last used subdomain
✅ Next login: subdomain will be pre-filled
✅ Saves time for frequent users
```

### Tip 2: Switch Workspaces
```
✅ Logout from current workspace
✅ Login with different subdomain
✅ Each workspace has isolated data
```

### Tip 3: Test Both Workspaces
```
✅ Use aucwin-crm for primary testing
✅ Use aucwincompany for multi-tenant verification
✅ Verify data isolation between them
```

### Tip 4: Check Headers
```
✅ All API calls include x-workspace-id header
✅ Backend routes to correct database
✅ Complete data isolation ensured
```

---

## 🎓 For New Team Members

### Your First Login:

1. **Get Credentials**
   - Contact admin for password
   - Choose workspace: aucwin-crm or aucwincompany
   
2. **Install App**
   ```bash
   cd AucwinMultiSaasApp
   npm install
   npm start
   ```

3. **Login**
   - Subdomain: aucwin-crm (or aucwincompany)
   - Email: super_admin@aucwin.com (or @aucwincompany.com)
   - Password: [from admin]

4. **Explore**
   - Dashboard
   - Leads
   - Clients
   - Tasks
   - Settings

---

## 📄 Related Documentation

- **Complete Credentials:** `TEST_CREDENTIALS.md`
- **Testing Guide:** `TESTING_GUIDE.md`
- **Quick Start:** `QUICK_START.md`
- **Implementation:** `IMPLEMENTATION_SUMMARY.md`

---

## ✅ Quick Verification

Before you start testing:

```bash
# 1. Check backend
curl https://aucwinapis.auctech.ca/health
# Should return: {"status": "ok"}

# 2. Check admin panel
# Open in browser: http://localhost:5181

# 3. Verify workspace exists
# Should see both workspaces in admin panel

# 4. Test app
npm start
# App should start without errors
```

---

**Last Updated:** December 2024  
**Status:** ✅ Both Workspaces Active  
**Backend:** ✅ Accessible  
**App:** ✅ Ready for Testing

---

**Need Password?** → Contact Administrator  
**Need Help?** → See `TESTING_GUIDE.md`  
**All Docs?** → See `DOCUMENTATION_INDEX.md`
