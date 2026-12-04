# Test Credentials for AucWin Multi-Tenant App

## 🔐 Test Workspace Credentials

### Workspace 1: AucWin CRM (Primary)
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [Contact Administrator]
Role:       Super Admin
Status:     Active
Software:   CRM
Database:   Custom DB configured
```

**Additional Information:**
- **Company Name:** AucWin CRM
- **Registration Date:** 30 November 2026
- **Backend URL:** https://aucwinapis.auctech.ca
- **Software Type:** CRM (Customer Relationship Management)
- **Database:** Custom DB configured
- **Status:** Active ✅

---

### Workspace 2: AucwinCompany
```
Subdomain:  aucwincompany
Email:      super_admin@aucwincompany.com
Password:   [Contact Administrator]
Role:       Super Admin
Status:     Active
Software:   CRM
Database:   Custom DB configured
```

**Additional Information:**
- **Company Name:** AucwinCompany
- **Registration Date:** 30 November 2026
- **Backend URL:** https://aucwinapis.auctech.ca
- **Software Type:** CRM (Customer Relationship Management)
- **Database:** Custom DB configured
- **Status:** Active ✅
- **Management URL:** http://localhost:5181/app-management/details/6b0d4a38f1bdacb429deb542

---

## 📱 Login Instructions

### For Testing on Mobile/Emulator:

1. **Start the App**
   ```bash
   cd AucwinMultiSaasApp
   npm start
   ```

2. **Login Screen Fields:**
   - **Workspace Subdomain:** `aucwin-crm`
   - **Email:** `super_admin@aucwin.com`
   - **Password:** Ask administrator for password

3. **Expected Result:**
   - Login successful
   - Redirected to Dashboard
   - Super Admin access with full permissions

---

## 🧪 Test Scenarios

### Scenario 1: Valid Login
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   [valid password]
Expected:   ✅ Login successful, dashboard loads
```

### Scenario 2: Invalid Subdomain
```
Subdomain:  invalid-workspace
Email:      super_admin@aucwin.com
Password:   [valid password]
Expected:   ❌ Error: "This workspace doesn't exist"
```

### Scenario 3: Wrong Password
```
Subdomain:  aucwin-crm
Email:      super_admin@aucwin.com
Password:   wrongpassword
Expected:   ❌ Error: "That email and password don't match"
```

### Scenario 4: Empty Fields
```
Subdomain:  [empty]
Email:      [empty]
Password:   [empty]
Expected:   🚫 Sign in button disabled
```

---

## 👥 User Roles & Permissions

### Super Admin (`super_admin@aucwin.com`)
- ✅ Full system access
- ✅ User management
- ✅ Workspace settings
- ✅ All CRM features
- ✅ Reports & analytics
- ✅ Integrations
- ✅ Can impersonate other users

### Admin Role
- ✅ Team management
- ✅ Lead & client management
- ✅ Reports (team level)
- ✅ Settings (limited)
- ❌ Cannot manage other admins
- ❌ Cannot access billing

### Employee Role
- ✅ View assigned leads
- ✅ Manage own clients
- ✅ Tasks & follow-ups
- ✅ Personal dashboard
- ❌ Cannot see other employees' data
- ❌ No admin access

---

## 🔧 Backend API Endpoints

### Base URL
```
https://aucwinapis.auctech.ca
```

### Authentication Endpoint
```
POST /api/auth/login
Headers:
  Content-Type: application/json
  x-workspace-id: aucwin-crm

Body:
{
  "email": "super_admin@aucwin.com",
  "password": "your_password"
}

Response:
{
  "statusCode": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "...",
      "email": "super_admin@aucwin.com",
      "full_name": "Super Admin",
      "role": "super_admin",
      "is_active": true,
      "workspace_id": "..."
    }
  },
  "message": "Login successful"
}
```

### Get User Profile
```
GET /api/auth/me
Headers:
  Authorization: Bearer <token>
  x-workspace-id: aucwin-crm

Response:
{
  "statusCode": 200,
  "data": {
    "_id": "...",
    "email": "super_admin@aucwin.com",
    "full_name": "Super Admin",
    "role": "super_admin",
    "department": { "name": "Management" },
    "is_active": true
  }
}
```

---

## 🌐 Workspace Information

### Available Workspaces Summary

| Workspace | Subdomain | Status | Registered | Database |
|-----------|-----------|--------|------------|----------|
| AucWin CRM | aucwin-crm | Active ✅ | 30 Nov 2026 | Custom DB |
| AucwinCompany | aucwincompany | Active ✅ | 30 Nov 2026 | Custom DB |

### Database Details
- **Type:** Custom MongoDB Database
- **Connection:** Dedicated database per workspace
- **Isolation:** Complete data separation between workspaces
- **Collections:**
  - users
  - leads
  - clients
  - tasks
  - follow_ups
  - activities
  - documents
  - payments
  - chat_channels
  - chat_messages
  - integrations

### Workspace Features
- ✅ Lead Management
- ✅ Client Management
- ✅ Task & Follow-up System
- ✅ Team Chat
- ✅ Document Management
- ✅ Payment Tracking
- ✅ Activity Logs
- ✅ Reports & Analytics
- ✅ Calendar & Meetings
- ✅ Integrations Support

---

## 🔐 Security Notes

### Password Requirements
- Minimum 8 characters
- Mix of letters and numbers recommended
- Case-sensitive
- No spaces allowed

### Session Management
- JWT token expires in 7 days (default)
- Token stored in secure storage
- Auto-logout on token expiration
- Refresh token not implemented (use login again)

### Data Isolation
- Each workspace has dedicated database
- Users can only access their workspace data
- Subdomain + software type uniquely identifies workspace
- No cross-workspace data access

---

## 📞 Support & Troubleshooting

### Cannot Login?
1. ✓ Check subdomain spelling: `aucwin-crm` (lowercase)
2. ✓ Verify email is correct
3. ✓ Check Caps Lock is off
4. ✓ Ensure internet connection
5. ✓ Contact administrator for password reset

### Workspace Not Found?
- Verify subdomain is exactly: `aucwin-crm`
- Check backend is accessible
- Contact support if issue persists

### App Crashes?
1. Clear app data/cache
2. Reinstall the app
3. Check device compatibility
4. Report to tech support with error logs

---

## 🚨 Important Notes

⚠️ **Security Warning:**
- Never share your credentials publicly
- Use strong, unique passwords
- Logout from shared devices
- Report suspicious activity immediately

⚠️ **Data Privacy:**
- All data is encrypted in transit (HTTPS)
- Credentials stored securely on device
- No data shared between workspaces
- GDPR compliant

⚠️ **For Testing Only:**
- These credentials are for testing/development
- Production credentials should be different
- Change default passwords immediately
- Use environment-specific credentials

---

## 📧 Contact Information

### Workspace Administrators

**AucWin CRM Workspace:**
- Email: super_admin@aucwin.com
- Role: Super Admin
- Access Level: Full System Access
- Workspace: aucwin-crm

**AucwinCompany Workspace:**
- Email: super_admin@aucwincompany.com
- Role: Super Admin
- Access Level: Full System Access
- Workspace: aucwincompany

### Technical Support
- Backend API: https://aucwinapis.auctech.ca
- Health Check: https://aucwinapis.auctech.ca/health
- Admin Panel: http://localhost:5181/app-management
- API Docs: [Contact for access]

### Management Portal
- **Platform Admin:** http://localhost:5181
- **Login:** Platform super admin credentials
- **Features:**
  - View all workspaces
  - Manage subscriptions
  - Monitor workspace status
  - Configure databases

**Emergency Contact:**
- For critical issues
- 24/7 support (if available)
- Escalation procedures in place

---

## ✅ Verification Checklist

Before using these credentials:
- [ ] Backend is accessible
- [ ] Workspace exists and is active
- [ ] Database is configured
- [ ] User account exists
- [ ] Password is known/set
- [ ] Network connectivity is good
- [ ] App is latest version

---

**Last Updated:** December 2024
**Document Version:** 1.0
**Workspace Status:** Active ✅
**Software Type:** CRM
**Database:** Custom DB Configured

---

**Note:** Password information ko secure rakhein aur publicly share na karein. For actual password, administrator se contact karein.
