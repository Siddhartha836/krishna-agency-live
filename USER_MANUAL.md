# User Account System - Manual

This guide explains the new User Account System features added to the Krishna Agency website.

## 1. User Registration & Login
- **Unified Authentication**: Navigate to `/login` or `/register`.
- **Modes**: 
  - **Email/Password**: Standard registration.
  - **OTP Login**: Use Email OTP for passwordless login.
  - **Google Login**: One-click login with Google Account.

## 2. Forgot Password
- Navigate to `/login`.
- Click **"Forgot Password?"**.
- Enter your registered email address.
- You will receive a reset link (in development, check server console or use specific email setup).
- Click the link to set a new password.

## 3. Profile Management
- Navigate to `/profile` (accessible via Navbar user icon).
- **Identity Vault**: Update your Name, Email, Phone, Avatar, and Password.
- **Acquisitions**: View your order history and details.
- **Logistics Nodes**: Manage multiple shipping addresses.
  - Add new addresses.
  - Set a primary address.
  - Delete old addresses.
- **Gold Points Ledger**: View your loyalty points and history.

## 4. Wishlist / Favorites
- Click the **Heart Icon** on any product to add/remove from Wishlist.
- Navigate to `/wishlist` to view all saved items.
- Move items directly to Cart for purchase.
- **Syncing**: Wishlist items are saved to your account and accessible across devices.

## 5. Security
- **Secure Session**: Your current session ID is displayed in the Security Matrix tab.
- **Global Logout**: Terminate your session securely.

## Testing Instructions
1. **Register** a new user.
2. **Login** and go to **Profile**.
3. Add a few **Addresses** in "Logistics Nodes".
4. Go to **Products**, add items to **Wishlist**.
5. Check **Wishlist** page (should show items).
6. **Logout** and **Login** again -> Wishlist and Addresses should persist.
7. Try "Forgot Password" flow using the link in Login page.

## Tech Stack Details
- **Backend**: Node.js/Express with MongoDB.
- **Frontend**: React/Vite with Context API (Auth, Wishlist, Cart).
- **Security**: JWT Authentication, BCrypt Hashing, OTP verification.
