const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
    identifier: {
        type: String, // email or phone
        required: true,
        index: true
    },
    otp: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['email', 'phone'],
        required: true
    },
    purpose: {
        type: String,
        enum: ['login', 'register', 'reset'],
        default: 'login'
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    verified: {
        type: Boolean,
        default: false
    },
    expiresAt: {
        type: Date,
        required: true,
        index: { expires: 0 } // TTL index - auto-delete after expiration
    }
}, {
    timestamps: true
});

module.exports = mongoose.models.OTP || mongoose.model('OTP', otpSchema);
