const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Banner title is required'],
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        required: [true, 'Banner image is required']
    },
    link: {
        type: String,
        default: '/products'
    },
    buttonText: {
        type: String,
        default: 'Shop Now'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    },
    backgroundColor: {
        type: String,
        default: '#1e1b4b'
    },
    textColor: {
        type: String,
        default: '#ffffff'
    }
}, {
    timestamps: true
});

// Index for faster queries
bannerSchema.index({ isActive: 1, order: 1 });

module.exports = mongoose.models.Banner || mongoose.model('Banner', bannerSchema);
