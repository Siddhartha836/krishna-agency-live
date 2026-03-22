const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const { sendPromotionalOffer } = require('../utils/notification');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc Request OTP for Admin Phone Login
const requestAdminOTP = async (req, res) => {
    const { phone } = req.body;
    const user = await User.findOne({ phone, isAdmin: true });

    if (!user) {
        return res.status(404).json({ message: 'Admin with this phone registry not found.' });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = Date.now() + 10 * 60 * 1000; // 10 mins
    await user.save();

    console.log(`[DIVINE DEBUG] Security Passkey for ${phone}: ${otp}`);

    res.json({ message: 'Security passkey dispatched to your registered device.', phone, otp });
};

// @desc Verify OTP & Check Concurrent Access
const verifyAdminOTP = async (req, res) => {
    const { phone, otp } = req.body;
    const user = await User.findOne({ phone, isAdmin: true });

    if (!user || user.otp !== otp || user.otpExpiry < Date.now()) {
        return res.status(401).json({ message: 'Invalid or expired security passkey.' });
    }

    // Step 2: Check if another admin is already active
    const activeAdmin = await User.findOne({
        isAdmin: true,
        isSessionActive: true,
        _id: { $ne: user._id }
    });

    if (activeAdmin) {
        // Create access request
        const existingRequest = activeAdmin.accessRequests.find(r =>
            r.requesterId.toString() === user._id.toString() && r.status === 'pending'
        );

        if (!existingRequest) {
            activeAdmin.accessRequests.push({ requesterId: user._id, status: 'pending' });
            await activeAdmin.save();
        }

        return res.status(202).json({
            message: 'Waiting for Primary Admin authorization...',
            status: 'pending_approval',
            requesterId: user._id
        });
    }

    // No active admin? Login successful
    const sessionId = Math.random().toString(36).substring(7);
    user.isSessionActive = true;
    user.activeSessionId = sessionId;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        activeSessionId: sessionId,
        token: generateToken(user._id)
    });
};

// @desc Google Login / Sync
const googleAuth = async (req, res) => {
    const { googleId, email, name, avatar } = req.body;
    let user = await User.findOne({ email });

    if (user) {
        user.googleId = googleId;
        if (avatar) user.avatar = avatar;
    } else {
        user = await User.create({
            name,
            email,
            googleId,
            avatar,
            password: Math.random().toString(36).substring(7) // Random pass for Google users
        });
    }

    const sessionId = Math.random().toString(36).substring(7);
    user.isSessionActive = true;
    user.activeSessionId = sessionId;
    await user.save();

    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        activeSessionId: sessionId,
        token: generateToken(user._id)
    });
};

// @desc Poll for Approval Status (for 2nd admin)
const checkApprovalStatus = async (req, res) => {
    const { requesterId } = req.params;

    // Check all admins if any approved this request
    const adminWithApproval = await User.findOne({
        'accessRequests.requesterId': requesterId,
        'accessRequests.status': 'approved'
    });

    if (adminWithApproval) {
        const user = await User.findById(requesterId);
        user.isSessionActive = true;
        await user.save();

        // Optional: Clean up the request
        adminWithApproval.accessRequests = adminWithApproval.accessRequests.filter(r =>
            r.requesterId.toString() !== requesterId
        );
        await adminWithApproval.save();

        return res.json({
            status: 'approved',
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id)
            }
        });
    }

    res.json({ status: 'pending' });
};

// @desc Approve Access Request (for 1st admin)
const approveAccessRequest = async (req, res) => {
    const { requesterId } = req.body;
    const admin = await User.findById(req.user._id);

    const request = admin.accessRequests.find(r => r.requesterId.toString() === requesterId);
    if (request) {
        request.status = 'approved';
        await admin.save();
        res.json({ message: 'Access authorized for requested administrator.' });
    } else {
        res.status(404).json({ message: 'Request manifest not found.' });
    }
};

// @desc Get My Pending Requests
const getMyPendingRequests = async (req, res) => {
    const admin = await User.findById(req.user._id).populate('accessRequests.requesterId', 'name phone');
    res.json(admin.accessRequests.filter(r => r.status === 'pending'));
};

// @desc Admin Logout (Clear session)
const adminLogout = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.isSessionActive = false;
        await user.save();
        res.json({ message: 'Session terminated successfully.' });
    } else {
        res.status(404).json({ message: 'User not found.' });
    }
};

// @desc Send Promotional Emails (Admin)
const sendPromo = async (req, res) => {
    const { title, message, link } = req.body;
    // User model is already imported at the top

    const users = await User.find({ promotionalOptIn: true });

    // Non-blocking call for sending emails
    sendPromotionalOffer(users, title, message, link);

    res.json({ message: `Promotion dispatch initialized for ${users.length} users.` });
};

module.exports = {
    requestAdminOTP,
    verifyAdminOTP,
    checkApprovalStatus,
    approveAccessRequest,
    getMyPendingRequests,
    adminLogout,
    sendPromo
};
