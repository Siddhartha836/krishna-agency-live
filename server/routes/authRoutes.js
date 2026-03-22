const express = require('express');
const router = express.Router();
const User = require('../models/User');
const OTP = require('../models/OTP');
const { generateOTP, sendEmailOTP, sendSMSOTP, sendResetPasswordEmail } = require('../utils/otpService');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { protect, admin } = require('../middleware/authMiddleware');

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'krishna_secret_key', {
        expiresIn: '30d'
    });
};

// @desc    Send OTP for login/registration
// @route   POST /api/auth/send-otp
// @access  Public
router.post('/send-otp', async (req, res) => {
    try {
        const { identifier, type, purpose, isAdmin } = req.body; // identifier = email or phone

        if (!identifier || !type) {
            return res.status(400).json({ message: 'Identifier and type are required' });
        }

        // Generate OTP
        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Delete any existing OTPs for this identifier
        await OTP.deleteMany({ identifier });

        // Save OTP to database
        await OTP.create({
            identifier,
            otp,
            type,
            purpose: purpose || 'login',
            isAdmin: isAdmin || false,
            expiresAt
        });

        // Send OTP
        let result;
        if (type === 'email') {
            result = await sendEmailOTP(identifier, otp, purpose);
        } else if (type === 'phone') {
            result = await sendSMSOTP(identifier, otp);
        }

        if (result.success) {
            res.json({
                message: 'OTP sent successfully',
                // In dev mode, return OTP for testing
                ...(process.env.NODE_ENV === 'development' && { otp: result.otp || otp })
            });
        } else {
            res.status(500).json({ message: result.message });
        }
    } catch (error) {
        console.error('Send OTP Error:', error);
        res.status(500).json({ message: 'Failed to send OTP', error: error.message });
    }
});

// @desc    Verify OTP and login/register
// @route   POST /api/auth/verify-otp
// @access  Public
router.post('/verify-otp', async (req, res) => {
    try {
        const { identifier, otp, name, isAdmin } = req.body;

        if (!identifier || !otp) {
            return res.status(400).json({ message: 'Identifier and OTP are required' });
        }

        // Find OTP
        const otpRecord = await OTP.findOne({
            identifier,
            otp,
            verified: false,
            expiresAt: { $gt: new Date() }
        });

        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Mark OTP as verified
        otpRecord.verified = true;
        await otpRecord.save();

        // Check if user exists
        let user = await User.findOne({
            $or: [
                { email: identifier },
                { phone: identifier }
            ]
        });

        // If user doesn't exist and purpose is register, create new user
        if (!user && otpRecord.purpose === 'register') {
            const userData = {
                name: name || 'User',
                isAdmin: isAdmin || false
            };

            if (otpRecord.type === 'email') {
                userData.email = identifier;
            } else {
                userData.phone = identifier;
            }

            user = await User.create(userData);
        }

        if (!user) {
            return res.status(404).json({ message: 'User not found. Please register first.' });
        }

        // Check admin access
        if (isAdmin && !user.isAdmin) {
            return res.status(403).json({ message: 'Unauthorized admin access' });
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            token
        });
    } catch (error) {
        console.error('Verify OTP Error:', error);
        res.status(500).json({ message: 'OTP verification failed', error: error.message });
    }
});

// @desc    Google OAuth Login/Register
// @route   POST /api/auth/google
// @access  Public
router.post('/google', async (req, res) => {
    try {
        const { credential, isAdmin } = req.body;

        if (!credential) {
            return res.status(400).json({ message: 'Google credential is required' });
        }

        // Verify Google token (you'll need to install google-auth-library)
        const { OAuth2Client } = require('google-auth-library');
        const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();
        const { email, name, picture } = payload;

        // Check if user exists
        let user = await User.findOne({ email });

        if (!user) {
            // Create new user
            user = await User.create({
                name,
                email,
                avatar: picture,
                isAdmin: isAdmin || false,
                googleId: payload.sub
            });
        }

        // Check admin access
        if (isAdmin && !user.isAdmin) {
            return res.status(403).json({ message: 'Unauthorized admin access' });
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            avatar: user.avatar,
            token
        });
    } catch (error) {
        console.error('Google Auth Error:', error);
        res.status(500).json({ message: 'Google authentication failed', error: error.message });
    }
});

// @desc    Traditional Email/Password Login
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password, isAdmin } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check password
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check admin access
        if (isAdmin && !user.isAdmin) {
            return res.status(403).json({ message: 'Unauthorized admin access' });
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            token
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// @desc    Traditional Email/Password Registration
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone, isAdmin } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }

        // Check if user exists
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            phone,
            isAdmin: isAdmin || false
        });

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            token
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch profile', error: error.message });
    }
});

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
// @access  Public
router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Generate token
        const resetToken = crypto.randomBytes(20).toString('hex');

        // Hash token and save
        user.resetPasswordToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

        await user.save();

        const result = await sendResetPasswordEmail(user.email, resetToken);

        if (result.success) {
            res.json({ message: 'Email sent' });
        } else {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
            res.status(500).json({ message: 'Email could not be sent' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @desc    Reset Password
// @route   PUT /api/auth/reset-password/:resetToken
// @access  Public
router.put('/reset-password/:resetToken', async (req, res) => {
    const resetPasswordToken = crypto
        .createHash('sha256')
        .update(req.params.resetToken)
        .digest('hex');

    try {
        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid token' });
        }

        user.password = req.body.password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.json({ message: 'Password updated success' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
