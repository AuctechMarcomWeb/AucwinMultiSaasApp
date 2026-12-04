# Subdomain-Based Login Architecture Flow

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Mobile App (React Native)                 │
│                                                                   │
│  ┌────────────────┐    ┌──────────────┐    ┌─────────────────┐ │
│  │ LoginScreen    │───▶│ AuthProvider │───▶│ HTTP Client     │ │
│  │                │    │              │    │                 │ │
│  │ - Subdomain    │    │ - signIn()   │    │ - request()     │ │
│  │ - Email        │    │ - signOut()  │    │ - x-workspace-id│ │
│  │ - Password     │    │ - profile    │    │ - Bearer token  │ │
│  └────────────────┘    └──────────────┘    └─────────────────┘ │
│                                                     │             │
│                                                     ▼             │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │            Secure Storage (expo-secure-store)               ││
│  │  - harbour.token (JWT)                                      ││
│  │  - harbour.subdomain (workspace identifier)                 ││
│  └─────────────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────────┬─┘
                                                                 │
                                     HTTPS Request               │
                                     x-workspace-id: acme-crm    │
                                     Authorization: Bearer xxx   │
                                                                 │
                                                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Backend Server (Express.js)                   │
│                   https://aucwinapis.auctech.ca                  │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │            Workspace Middleware                            │ │
│  │  1. Read x-workspace-id header                             │ │
│  │  2. Lookup workspace in main DB                            │ │
│  │  3. Connect to workspace-specific database                 │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              │                                    │
│                              ▼                                    │
│  ┌────────────────┐    ┌────────────────┐    ┌────────────────┐│
│  │ Main Database  │    │ Workspace DB 1 │    │ Workspace DB 2 ││
│  │                │    │                │    │                ││
│  │ - Workspaces   │    │ - Users        │    │ - Users        ││
│  │ - Plans        │    │ - Leads        │    │ - Leads        ││
│  │ - Configs      │    │ - Clients      │    │ - Clients      ││
│  │                │    │ - Tasks        │    │ - Tasks        ││
│  └────────────────┘    └────────────────┘    └────────────────┘│
│    (MongoDB)              (acme-crm DB)        (demo-crm DB)     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Login Flow Diagram

```
User                    App                     Backend              Database
 │                       │                        │                     │
 │  Enter subdomain,     │                        │                     │
 │  email, password      │                        │                     │
 ├──────────────────────▶│                        │                     │
 │                       │                        │                     │
 │                       │  Save subdomain to     │                     │
 │                       │  secure storage        │                     │
 │                       ├────────┐               │                     │
 │                       │        │               │                     │
 │                       │◀───────┘               │                     │
 │                       │                        │                     │
 │                       │  POST /api/auth/login  │                     │
 │                       │  Headers:              │                     │
 │                       │   x-workspace-id: acme │                     │
 │                       │  Body:                 │                     │
 │                       │   email, password      │                     │
 │                       ├───────────────────────▶│                     │
 │                       │                        │                     │
 │                       │                        │  Lookup workspace   │
 │                       │                        ├────────────────────▶│
 │                       │                        │                     │
 │                       │                        │  Workspace found    │
 │                       │                        │◀────────────────────┤
 │                       │                        │                     │
 │                       │                        │  Connect to         │
 │                       │                        │  acme-crm DB        │
 │                       │                        ├────────────────────▶│
 │                       │                        │                     │
 │                       │                        │  Find user by email │
 │                       │                        │  Check password     │
 │                       │                        ├────────────────────▶│
 │                       │                        │                     │
 │                       │                        │  User authenticated │
 │                       │                        │◀────────────────────┤
 │                       │                        │                     │
 │                       │  Response:             │                     │
 │                       │   token: JWT           │                     │
 │                       │   user: profile data   │                     │
 │                       │◀───────────────────────┤                     │
 │                       │                        │                     │
 │                       │  Save token to         │                     │
 │                       │  secure storage        │                     │
 │                       ├────────┐               │                     │
 │                       │        │               │                     │
 │                       │◀───────┘               │                     │
 │                       │                        │                     │
 │  Navigate to          │                        │                     │
 │  Dashboard            │                        │                     │
 │◀──────────────────────┤                        │                     │
 │                       │                        │                     │
```

---

## 📡 Subsequent API Call Flow

```
App                     Backend              Database
 │                       │                     │
 │  GET /api/leads       │                     │
 │  Headers:             │                     │
 │   x-workspace-id:     │                     │
 │     acme-crm          │                     │
 │   Authorization:      │                     │
 │     Bearer xxx        │                     │
 ├──────────────────────▶│                     │
 │                       │                     │
 │                       │  Workspace          │
 │                       │  Middleware         │
 │                       │  - Read header      │
 │                       │  - Connect to       │
 │                       │    acme-crm DB      │
 │                       ├────────────────────▶│
 │                       │                     │
 │                       │  Auth Middleware    │
 │                       │  - Verify JWT       │
 │                       │  - Load user        │
 │                       ├────────────────────▶│
 │                       │                     │
 │                       │  Controller         │
 │                       │  - Query leads      │
 │                       │    for this user    │
 │                       ├────────────────────▶│
 │                       │                     │
 │                       │  Leads data         │
 │                       │◀────────────────────┤
 │                       │                     │
 │  Response:            │                     │
 │   { rows: [...] }     │                     │
 │◀──────────────────────┤                     │
 │                       │                     │
```

---

## 🔐 Data Isolation Model

```
┌──────────────────────────────────────────────────────────────┐
│                        Main Database                          │
│                                                                │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Workspaces Collection                                  │  │
│  │                                                         │  │
│  │  {                                                      │  │
│  │    _id: "ws1",                                          │  │
│  │    subdomain: "acme-crm",                               │  │
│  │    dbUri: "mongodb://...acme_db",    ───────┐          │  │
│  │    is_active: true                           │          │  │
│  │  }                                            │          │  │
│  │                                               │          │  │
│  │  {                                            │          │  │
│  │    _id: "ws2",                                │          │  │
│  │    subdomain: "demo-crm",                     │          │  │
│  │    dbUri: "mongodb://...demo_db",    ────────┼─────┐   │  │
│  │    is_active: true                            │     │   │  │
│  │  }                                            │     │   │  │
│  └────────────────────────────────────────┬──────┘     │   │  │
└───────────────────────────────────────────┼────────────┼───┘  │
                                            │            │      │
                                            ▼            ▼      │
                            ┌───────────────────┐  ┌──────────────────┐
                            │  Acme CRM DB      │  │  Demo CRM DB     │
                            │                   │  │                  │
                            │  ┌──────────────┐ │  │  ┌──────────────┐│
                            │  │ Users        │ │  │  │ Users        ││
                            │  │  - john@acme │ │  │  │  - demo@demo ││
                            │  │  - jane@acme │ │  │  │  - test@demo ││
                            │  └──────────────┘ │  │  └──────────────┘│
                            │                   │  │                  │
                            │  ┌──────────────┐ │  │  ┌──────────────┐│
                            │  │ Leads        │ │  │  │ Leads        ││
                            │  │  - Lead A    │ │  │  │  - Lead X    ││
                            │  │  - Lead B    │ │  │  │  - Lead Y    ││
                            │  └──────────────┘ │  │  └──────────────┘│
                            │                   │  │                  │
                            │  ┌──────────────┐ │  │  ┌──────────────┐│
                            │  │ Clients      │ │  │  │ Clients      ││
                            │  │  - Client 1  │ │  │  │  - Client 9  ││
                            │  │  - Client 2  │ │  │  │  - Client 10 ││
                            │  └──────────────┘ │  │  └──────────────┘│
                            └───────────────────┘  └──────────────────┘

                            ☑️ Complete Isolation   ☑️ Complete Isolation
                            ☑️ No Data Leakage      ☑️ No Data Leakage
```

---

## 🔄 Subdomain Remember Flow

```
First Login                    Logout                     Next Login
     │                           │                              │
     │  Enter subdomain          │                              │
     │  "acme-crm"               │                              │
     ▼                           │                              │
┌─────────┐                      │                              │
│ Storage │                      │                              │
│  Save:  │                      │                              │
│ subdomain│                     │  Clear:                      │
│ = "acme"│                      │  subdomain = null            │
└─────────┘                      ▼                              │
     │                      ┌─────────┐                         │
     │                      │ Storage │                         │
     │                      │  Empty  │                         │
     │                      └─────────┘                         │
     │                           │                              │
     │                           │                              ▼
     │                           │                      ┌──────────────┐
     │                           │                      │ Login Screen │
     │                           │                      │   Opens      │
     │                           │                      └──────────────┘
     │                           │                              │
     │                           │                              │
     │                           │                      Load from storage
     │                           │                              │
     │                           │                              ▼
     │                           │                      ┌──────────────┐
     │                           │                      │ Subdomain    │
     │                           │                      │ Already      │
     │                           │                      │ Filled!      │
     │                           │                      │ "acme-crm"   │
     │                           │                      └──────────────┘
```

---

## 📊 Multi-Workspace Switching

```
Current State: Logged in Acme CRM
                      │
                      │ User wants to switch
                      │ to Demo CRM
                      ▼
              ┌────────────────┐
              │  Logout        │
              │  - Clear token │
              │  - Clear sub   │
              └────────────────┘
                      │
                      ▼
              ┌────────────────┐
              │  Login Screen  │
              │  - Empty form  │
              └────────────────┘
                      │
                      │ Enter new subdomain
                      │ "demo-crm"
                      ▼
              ┌────────────────┐
              │  Save new sub  │
              │  Login to Demo │
              └────────────────┘
                      │
                      ▼
        Now accessing Demo CRM data
```

---

**Note:** Yeh architecture ensure karta hai ki:
1. ✅ Har workspace ka data isolated hai
2. ✅ Users sirf apne workspace ka data access kar sakte hain
3. ✅ Subdomain ke basis pe automatic database routing
4. ✅ Secure token aur subdomain storage
5. ✅ User-friendly remember subdomain feature
