# Quick Setup Guide for Authentication

## 🚀 Quick Start (5 Minutes)

Follow these steps to get authentication working:

---

## Step 1: Configure Gmail for Email OTP (2 minutes)

### Option A: Use Your Personal Gmail

1. **Enable 2-Factor Authentication**
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification" → Turn it on
   - Follow the prompts

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Krishna Agency"
   - Click "Generate"
   - Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

3. **Update Server .env**
   ```env
   EMAIL_USER=youremail@gmail.com
   EMAIL_PASSWORD=abcdefghijklmnop
   ```
   (Remove spaces from the app password)

### Option B: Skip for Now (Testing Mode)
- Leave the default values
- OTPs will be shown in the API response for testing
- You can still test email/password and Google login

---

## Step 2: Set Up Google OAuth (3 minutes)

### Create Google OAuth Credentials

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create/Select Project**
   - Click "Select a project" → "New Project"
   - Name: "Krishna Agency"
   - Click "Create"

3. **Enable Google+ API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API"
   - Click "Enable"

4. **Configure OAuth Consent Screen**
   - Go to "APIs & Services" → "OAuth consent screen"
   - Select "External" → Click "Create"
   - Fill in:
     - App name: `Krishna Agency`
     - User support email: Your email
     - Developer contact: Your email
   - Click "Save and Continue"
   - Skip "Scopes" → Click "Save and Continue"
   - Add test users (your email) → Click "Save and Continue"

5. **Create OAuth Client ID**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Web application"
   - Name: "Krishna Agency Web"
   - Authorized JavaScript origins:
     ```
     http://localhost:5173
     http://localhost:3000
     ```
   - Authorized redirect URIs:
     ```
     http://localhost:5173
     http://localhost:3000
     ```
   - Click "Create"

6. **Copy Client ID**
   - You'll see a popup with your Client ID
   - It looks like: `123456789-abcdefg.apps.googleusercontent.com`
   - Copy this!

7. **Update Both .env Files**
   
   **Server (.env):**
   ```env
   GOOGLE_CLIENT_ID=123456789-abcdefg.apps.googleusercontent.com
   ```
   
   **Client (.env):**
   ```env
   # Vite requires VITE_ prefix
   VITE_GOOGLE_CLIENT_ID=123456789-abcdefg.apps.googleusercontent.com
   ```

---

## Step 3: Restart Server & Client

### Restart Backend Server
```bash
# Stop current server (Ctrl+C in terminal)
cd server
node server.js
```

### Restart Frontend (if needed)
```bash
# Stop current dev server (Ctrl+C)
cd client
npm run dev -- --port 5173
```

---

## Step 4: Test Authentication

### Test Email/Password Login
1. Go to http://localhost:5173/login
2. Click "Email/Password" tab
3. Enter any email and password
4. Click "Register" first to create account
5. Then try "Login"

### Test Email OTP
1. Go to http://localhost:5173/login
2. Click "Email OTP" tab
3. Enter your email
4. Click "Send OTP"
5. Check your email for OTP (or check API response in dev mode)
6. Enter OTP and verify

### Test Google Login
1. Go to http://localhost:5173/login
2. Scroll down to "OR" section
3. Click "Sign in with Google" button
4. Select your Google account
5. You should be logged in!

### Test Admin Login
1. Go to http://localhost:5173/admin-auth
2. Try any of the above methods
3. Note: You need to be marked as admin in database

---

## Step 5: Mark User as Admin (Optional)

If you want to test admin features:

1. **Using MongoDB Compass or Shell:**
   ```javascript
   // Connect to your database
   use krishna_agency
   
   // Find your user
   db.users.find({ email: "your@email.com" })
   
   // Update to admin
   db.users.updateOne(
     { email: "your@email.com" },
     { $set: { isAdmin: true } }
   )
   ```

2. **Or create admin directly:**
   - Register at `/admin-auth`
   - Then update in database as shown above

---

## 🎯 What Works Without Configuration

### ✅ Works Immediately:
- Email/Password login/register
- Phone OTP (shows OTP in response)
- Email OTP (shows OTP in response)

### ⚠️ Needs Configuration:
- Email OTP (actual email sending) → Needs Gmail setup
- Google OAuth → Needs Google Cloud setup
- SMS OTP (actual SMS) → Needs Twilio (optional)

---

## 🔍 Troubleshooting

### Gmail OTP Not Sending
**Problem:** "Failed to send OTP"
**Solution:**
- Verify 2FA is enabled
- Check app password is correct (no spaces)
- Make sure EMAIL_USER and EMAIL_PASSWORD are in server/.env
- Restart server after updating .env

### Google Login Not Working
**Problem:** "Google authentication failed"
**Solution:**
- Verify Client ID is same in both .env files
- Check authorized origins include http://localhost:5173
- Make sure Google+ API is enabled
- Clear browser cache and try again

### "User not found" Error
**Problem:** Trying to login but user doesn't exist
**Solution:**
- Switch to "Register" mode first
- Create account, then try login

### OTP Expired
**Problem:** "Invalid or expired OTP"
**Solution:**
- OTPs expire in 10 minutes
- Request a new OTP
- Enter it within 10 minutes

---

## 📱 Testing Checklist

- [ ] Email/Password Register works
- [ ] Email/Password Login works
- [ ] Email OTP sends (or shows in response)
- [ ] Email OTP verification works
- [ ] Phone OTP shows in response
- [ ] Phone OTP verification works
- [ ] Google login button appears
- [ ] Google login works
- [ ] Admin login at /admin-auth works
- [ ] Regular user login at /login works

---

## 🎉 You're Done!

Once you complete the setup:
1. Users can register/login with multiple methods
2. Admins can access admin panel
3. OTPs work for passwordless login
4. Google OAuth provides one-click login

**Next Steps:**
- Test all authentication methods
- Add your email to test OTP
- Try Google login
- Access admin dashboard at /admin/dashboard
- Manage banners at /admin/banners

---

## 📞 Need Help?

If you encounter issues:
1. Check server console for errors
2. Check browser console for errors
3. Verify all .env variables are set
4. Make sure server and client are both running
5. Try clearing browser cache

**Common Commands:**
```bash
# Check if server is running
curl http://localhost:5000/api/auth/profile

# Check if client is running
curl http://localhost:5173

# View server logs
cd server && node server.js

# Restart everything
# Ctrl+C to stop, then restart
```

Good luck! 🚀
