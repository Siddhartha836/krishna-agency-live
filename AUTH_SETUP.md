# Multi-Method Authentication System

## Overview
Krishna Agency now supports **3 authentication methods** for both **Users** and **Admins**:

1. **Email/Password** (Traditional)
2. **OTP via Email**
3. **OTP via Phone/SMS**
4. **Google OAuth** (Sign in with Google)

---

## Environment Variables Required

Add these to your `.env` file in the **server** directory:

```env
# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (for OTP)
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here

# Twilio (for SMS OTP) - Optional
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Node Environment
NODE_ENV=development
```

Add this to your `.env` file in the **client** directory:

```env
# NOTE: Vite requires VITE_ prefix (not REACT_APP_)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

---

## Setup Instructions

### 1. Email OTP Setup (Gmail)

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an **App Password**:
   - Go to Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Copy the 16-character password
4. Add to `.env`:
   ```
   EMAIL_USER=youremail@gmail.com
   EMAIL_PASSWORD=your_16_char_app_password
   ```

### 2. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google+ API**
4. Go to **Credentials** → Create Credentials → OAuth 2.0 Client ID
5. Configure OAuth consent screen
6. Add Authorized JavaScript origins:
   ```
   http://localhost:5173
   http://localhost:3000
   ```
7. Add Authorized redirect URIs:
   ```
   http://localhost:5173
   http://localhost:3000
   ```
8. Copy the **Client ID** and add to both `.env` files

### 3. SMS OTP Setup (Twilio) - Optional

1. Sign up at [Twilio](https://www.twilio.com/)
2. Get a phone number
3. Copy Account SID, Auth Token, and Phone Number
4. Add to server `.env`

**Note:** If Twilio is not configured, the system will work in dev mode and show OTP in the response for testing.

---

## API Endpoints

### Authentication Routes (`/api/auth`)

#### 1. Send OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "identifier": "user@example.com" or "+1234567890",
  "type": "email" or "phone",
  "purpose": "login" or "register",
  "isAdmin": false
}
```

**Response:**
```json
{
  "message": "OTP sent successfully",
  "otp": "123456" // Only in development mode
}
```

#### 2. Verify OTP
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "identifier": "user@example.com",
  "otp": "123456",
  "name": "John Doe", // Required for registration
  "isAdmin": false
}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "user@example.com",
  "isAdmin": false,
  "token": "jwt_token_here"
}
```

#### 3. Google OAuth
```http
POST /api/auth/google
Content-Type: application/json

{
  "credential": "google_credential_token",
  "isAdmin": false
}
```

#### 4. Email/Password Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "isAdmin": false
}
```

#### 5. Email/Password Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "phone": "+1234567890", // Optional
  "isAdmin": false
}
```

---

## Frontend Usage

### User Login/Register
Navigate to:
- `/login` - User login page
- `/register` - User registration page

### Admin Login/Register
Navigate to:
- `/admin-auth` - Admin authentication page

### Features:
- **Tabbed Interface**: Switch between Email/Password, Email OTP, and Phone OTP
- **Mode Toggle**: Switch between Login and Register
- **Google Button**: One-click Google sign-in
- **OTP Flow**: 
  1. Enter email/phone → Send OTP
  2. Enter OTP → Verify and login
- **Auto-redirect**: After successful auth, redirects to intended page

---

## Database Models

### OTP Model
```javascript
{
  identifier: String,      // email or phone
  otp: String,            // 6-digit code
  type: 'email' | 'phone',
  purpose: 'login' | 'register' | 'reset',
  isAdmin: Boolean,
  verified: Boolean,
  expiresAt: Date,        // Auto-deletes after 10 minutes
  createdAt: Date
}
```

### User Model Updates
```javascript
{
  name: String,
  email: String,
  phone: String,          // New field
  password: String,       // Optional (for OAuth users)
  googleId: String,       // New field
  avatar: String,         // New field (from Google)
  isAdmin: Boolean
}
```

---

## Security Features

1. **OTP Expiration**: OTPs expire after 10 minutes
2. **One-time Use**: OTPs are marked as verified after use
3. **JWT Tokens**: 30-day expiration
4. **Password Hashing**: Bcrypt with salt rounds
5. **Admin Verification**: Separate admin flag check
6. **CORS Protection**: Configured in server

---

## Testing in Development

### Email OTP
1. Go to `/login`
2. Click "Email OTP" tab
3. Enter your email
4. Check console/response for OTP (in dev mode)
5. Enter OTP and verify

### Phone OTP
1. Without Twilio: OTP will be shown in API response
2. With Twilio: OTP sent via SMS

### Google OAuth
1. Click "Sign in with Google" button
2. Select Google account
3. Auto-login

---

## Production Checklist

- [ ] Set `NODE_ENV=production` in server `.env`
- [ ] Configure real Gmail account for OTP emails
- [ ] Set up Twilio for SMS (if using phone OTP)
- [ ] Configure Google OAuth with production URLs
- [ ] Set strong `JWT_SECRET`
- [ ] Remove OTP from API responses (auto-removed in production)
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain

---

## Troubleshooting

### Email OTP not sending
- Check Gmail App Password is correct
- Ensure 2FA is enabled on Google account
- Check EMAIL_USER and EMAIL_PASSWORD in .env

### Google OAuth not working
- Verify GOOGLE_CLIENT_ID matches in both .env files
- Check authorized origins and redirect URIs
- Ensure Google+ API is enabled

### SMS OTP not working
- Verify Twilio credentials
- Check phone number format (+1234567890)
- In dev mode, OTP will be in response

---

## File Structure

```
server/
├── models/
│   ├── User.js
│   ├── OTP.js
│   └── Banner.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── ...
├── utils/
│   └── otpService.js
└── server.js

client/
├── pages/
│   ├── UnifiedAuth.jsx
│   └── ...
└── App.jsx
```

---

## Support

For issues or questions, contact the development team or refer to:
- [Nodemailer Docs](https://nodemailer.com/)
- [Twilio Docs](https://www.twilio.com/docs)
- [Google OAuth Docs](https://developers.google.com/identity/protocols/oauth2)
