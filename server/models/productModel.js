const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }, // Changed from name to user reference for verification
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    images: [{ type: String }], // Array of image URLs
    isVerifiedPurchase: { type: Boolean, default: false },
    helpful: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // Users who found this helpful
}, { timestamps: true });

const variantSchema = new mongoose.Schema({
    sku: { type: String },
    attributes: { type: Map, of: String }, // e.g., { "Color": "Black", "Storage": "256GB" }
    price: { type: Number, required: true },
    mrp: { type: Number, required: true },
    countInStock: { type: Number, required: true, default: 0 }
});

const productSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    image: { type: String, required: true },
    images: [{ type: String }],
    brand: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    details: [{
        label: String,
        val: String
    }],
    reviews: [reviewSchema],
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    mrp: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true, default: 0 }, // Base Price for display
    countInStock: { type: Number, required: true, default: 0 }, // Global stock (if no variants)
    hasVariants: { type: Boolean, default: false },
    variants: [variantSchema],
    isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
