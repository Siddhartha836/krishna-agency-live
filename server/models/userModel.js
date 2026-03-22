const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    isAdmin: { type: Boolean, default: false },
    googleId: { type: String },
    avatar: { type: String, default: '' },
    phone: { type: String, default: '' },
    otp: { type: String },
    otpExpiry: { type: Date },
    isSessionActive: { type: Boolean, default: false },
    activeSessionId: { type: String },
    accessRequests: [{
        requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { type: String, enum: ['pending', 'approved', 'denied'], default: 'pending' },
        createdAt: { type: Date, default: Date.now }
    }],
    addresses: [{
        street: String,
        city: String,
        state: String,
        zip: String,
        isDefault: { type: Boolean, default: false }
    }],
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    cart: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        selectedVariant: { type: Map, of: String },
        qty: { type: Number, required: true, default: 1 },
        installationDetails: { isRequired: Boolean, scheduledDate: Date },
        exchangeDetails: { applied: Boolean, value: Number, details: String },
        cartItemId: { type: String } // Unique local identifier for differentiating variants
    }],
    priceDropSubscriptions: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        thresholdPrice: Number
    }],
    promotionalOptIn: { type: Boolean, default: true },
    points: { type: Number, default: 0 }
}, { timestamps: true });

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
