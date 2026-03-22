# Google OAuth Setup - Quick Fix

## Current Error
```
Access blocked: Authorization Error
Error 401: invalid_client
The OAuth client was not found.
```

This is **expected** - it means the Google button is working, but you haven't set up Google OAuth credentials yet.

---

## ✅ RECOMMENDED: Use Email/Password Instead

**Fastest way to get started (30 seconds):**

1. Go back to: http://localhost:5173/login
2. Click **"Email/Password"** tab (first tab)
3. Fill in the form:
   ```
   Name: Siddhartha
   Email: siddhartha6541@gmail.com
   Password: (choose any password)
   ```
4. Click **"Register"**
5. ✅ **You're in!**

**Next time:**
- Just use "Login" with your email and password
- No Google setup needed!

---

## 🔧 OPTIONAL: Set Up Google OAuth

**Only do this if you really want Google sign-in:**

### Step 1: Google Cloud Console Setup (3 minutes)

1. **Visit:** https://console.cloud.google.com/

2. **Create Project:**
   - Click "Select a project" → "New Project"
   - Name: `Krishna Agency`
   - Click "Create"
   - Wait for project creation

3. **Enable API:**
   - Go to "APIs & Services" → "Library"
   - Search: `Google+ API`
   - Click "Enable"

4. **OAuth Consent Screen:**
   - Go to "APIs & Services" → "OAuth consent screen"
   - Choose "External" → Click "Create"
   - Fill in:
     - App name: `Krishna Agency`
     - User support email: `siddhartha6541@gmail.com`
     - Developer email: `siddhartha6541@gmail.com`
   - Click "Save and Continue" (3 times)
   - Add test user: `siddhartha6541@gmail.com`
   - Click "Save and Continue"

5. **Create Credentials:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: **Web application**
   - Name: `Krishna Agency Web`
   - **Authorized JavaScript origins:**
     ```
     http://localhost:5173
     ```
   - **Authorized redirect URIs:**
     ```
     http://localhost:5173
     ```
   - Click "Create"

6. **Copy Client ID:**
   - A popup will show your credentials
   - Copy the **Client ID**
   - It looks like: `123456789-abcdefghijk.apps.googleusercontent.com`

### Step 2: Update Your .env File

1. **Open:** `client/.env`

2. **Replace this line:**
   ```env
   VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
   ```

3. **With your actual Client ID:**
   ```env
   VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijk.apps.googleusercontent.com
   ```

4. **Also update:** `server/.env`
   ```env
   GOOGLE_CLIENT_ID=123456789-abcdefghijk.apps.googleusercontent.com
   ```
   (Use the SAME Client ID in both files)

### Step 3: Restart Dev Server

```bash
# Stop the client dev server (Ctrl+C)
# Then restart:
cd client
npm run dev -- --port 5173
```

### Step 4: Test Google Login

1. Go to: http://localhost:5173/login
2. Click "Sign in with Google" button
3. Select your Google account
4. ✅ **Logged in!**

---

## 📊 Comparison

| Method | Setup Time | Works Now? |
|--------|-----------|------------|
| **Email/Password** | 30 seconds | ✅ YES |
| **Email OTP** | 30 seconds | ✅ YES |
| **Phone OTP** | 30 seconds | ✅ YES |
| **Google OAuth** | 5 minutes | ⚠️ Needs setup |

---

## 🎯 My Recommendation

**For now:**
1. ✅ Use **Email/Password** to register and login
2. ✅ Test the app and explore features
3. ⏰ Set up Google OAuth later if you want it

**Why?**
- Email/Password works immediately
- No external setup required
- You can always add Google later
- All features work the same way

---

## 🚀 Quick Start (Right Now!)

```bash
1. Go to: http://localhost:5173/login
2. Click: "Email/Password" tab
3. Enter:
   - Name: Siddhartha
   - Email: siddhartha6541@gmail.com  
   - Password: (your choice)
4. Click: "Register"
5. ✅ Done! You're logged in!
```

---

## ❓ Need Help?

**If you want to use Google OAuth:**
- Follow the steps above
- Takes about 5 minutes
- Free with Google account

**If you want to skip Google:**
- Just use Email/Password
- Works perfectly
- No setup needed

**Both options give you full access to:**
- ✅ User dashboard
- ✅ Shopping features
- ✅ Order management
- ✅ Profile settings
- ✅ Admin panel (if admin)

---

**Choose what works best for you!** 🎉
