const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        unique: true,
        sparse: true, // Allows multiple null values
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        unique: true,
        sparse: true // Allows multiple null values
    },
    password: {
        type: String,
        // Not required for OAuth users
        minlength: 6
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    avatar: {
        type: String,
        default: ''
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    isBlocked: {
        type: Boolean,
        default: false
    },
    addresses: [{
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
        isDefault: Boolean
    }],
    orders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order'
    }],
    otp: {
        type: String
    },
    otpExpiry: {
        type: Date
    },
    activeSessionId: {
        type: String
    },
    accessRequests: [{
        requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { type: String, enum: ['pending', 'approved', 'denied'], default: 'pending' },
        createdAt: { type: Date, default: Date.now }
    }],
    points: {
        type: Number,
        default: 0
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    wishlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    recentlyViewed: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    priceDropSubscriptions: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        thresholdPrice: { type: Number, required: true }
    }],
    promotionalOptIn: {
        type: Boolean,
        default: true
    },
    cart: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        qty: { type: Number, default: 1 },
        installationDetails: {
            isRequired: { type: Boolean, default: false },
            scheduledDate: { type: Date }
        },
        exchangeDetails: {
            applied: { type: Boolean, default: false },
            value: { type: Number, default: 0 },
            details: { type: String }
        }
    }],
    newsletterSubscription: {
        type: String, // Store email if subscribed anonymously or flag if registered
        default: null
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password') || !this.password) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to check password
userSchema.methods.matchPassword = async function (enteredPassword) {
    if (!this.password) {
        return false;
    }
    return await bcrypt.compare(enteredPassword, this.password);
};

// Ensure at least email or phone exists
userSchema.pre('validate', function (next) {
    if (!this.email && !this.phone && !this.googleId) {
        next(new Error('At least one of email, phone, or googleId is required'));
    } else {
        next();
    }
});

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
