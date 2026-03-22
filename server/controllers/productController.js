const Product = require('../models/productModel');

// @desc Fetch all products with filtering & search
const getProducts = async (req, res) => {
    try {
        const pageSize = Number(req.query.limit) || 12;
        const page = Number(req.query.pageNumber) || 1;

        // Filtering Logic
        const keyword = req.query.search ? {
            name: {
                $regex: req.query.search,
                $options: 'i'
            }
        } : {};

        const category = req.query.cat ? {
            $or: [
                { category: req.query.cat },
                { 'details.val': req.query.cat }, // Matches sub-category in details
                { name: { $regex: req.query.cat, $options: 'i' } } // Fallback for name search
            ]
        } : {};

        const brand = req.query.brand ? { brand: req.query.brand } : {};

        // Price Filter
        let priceFilter = {};
        if (req.query.minPrice || req.query.maxPrice) {
            priceFilter.price = {};
            if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
            if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
        }

        // Ratings Filter
        let ratingFilter = {};
        if (req.query.rating) {
            ratingFilter.rating = { $gte: Number(req.query.rating) };
        }

        const filter = { ...keyword, ...category, ...brand, ...priceFilter, ...ratingFilter };

        // Sorting Logic
        let sort = { createdAt: -1 }; // Default: Newest
        if (req.query.sort) {
            switch (req.query.sort) {
                case 'price-asc':
                    sort = { price: 1 };
                    break;
                case 'price-desc':
                    sort = { price: -1 };
                    break;
                case 'popularity':
                    sort = { rating: -1, numReviews: -1 };
                    break;
                case 'newest':
                    sort = { createdAt: -1 };
                    break;
                default:
                    sort = { createdAt: -1 };
            }
        }

        const count = await Product.countDocuments(filter);
        const products = await Product.find(filter)
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort(sort);

        // Get unique brands and categories for sidebar (optional optimization: cache this or separate endpoint)
        // For now, let frontend handle or separate call. But maybe return brands for current search?
        // Let's keep it simple for now and rely on frontend static list or separate dynamic fetch if needed.

        res.json({ products, page, pages: Math.ceil(count / pageSize), count });
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching products', error: error.message });
    }
};

// @desc Get Search Suggestions
const getSearchSuggestions = async (req, res) => {
    try {
        const keyword = req.query.search ? {
            name: {
                $regex: req.query.search,
                $options: 'i'
            }
        } : {};

        const products = await Product.find(keyword).select('name category image _id').limit(5);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Search Error', error: error.message });
    }
};

// @desc Fetch single product
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

// @desc Create a product
const createProduct = async (req, res) => {
    const { name, price, description, image, brand, category, countInStock, details } = req.body;

    const product = new Product({
        name: name || 'Divine Manifestation',
        price: price || 0,
        user: req.user._id,
        image: image || '/logo.svg',
        brand: brand || 'KA Signature',
        category: category || 'General',
        countInStock: countInStock || 0,
        numReviews: 0,
        description: description || 'No description available',
        details: details || []
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

const { sendPriceDropAlert } = require('../utils/notification');
// ... other imports

// @desc Update a product
const updateProduct = async (req, res) => {
    const { name, price, description, image, brand, category, countInStock, details } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        const oldPrice = product.price;

        product.name = name || product.name;
        product.price = price || product.price;
        product.description = description || product.description;
        product.image = image || product.image;
        product.brand = brand || product.brand;
        product.category = category || product.category;
        product.countInStock = countInStock || product.countInStock;
        product.details = details || product.details;

        const updatedProduct = await product.save();

        // Check for Price Drop and Trigger Alerts
        if (price && price < oldPrice) {
            const User = require('../models/User'); // Import here to avoid circular dependency
            // Find users who track this product and have threshold >= new price
            const interestedUsers = await User.find({
                'priceDropSubscriptions': {
                    $elemMatch: {
                        product: product._id,
                        thresholdPrice: { $gte: price }
                    }
                }
            });

            console.log(`📉 Price drop detected from ₹${oldPrice} to ₹${price}. Notifying ${interestedUsers.length} users.`);

            interestedUsers.forEach(user => {
                sendPriceDropAlert(user, updatedProduct, price);
                // Ideally, remove subscription after alert or keep it for further drops?
                // For now, let's keep it until user manually removes.
            });
        }

        res.json(updatedProduct);
    } else {
        res.status(404).json({ message: 'Product manifest not found' });
    }
};

// @desc Delete a product
const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.deleteOne();
        res.json({ message: 'Product removed from curation successfully' });
    } else {
        res.status(404).json({ message: 'Product manifest not found' });
    }
};

// @desc Create a new review
const createProductReview = async (req, res) => {
    const { rating, comment, images } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        const alreadyReviewed = product.reviews.find(
            (r) => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Product already reviewed');
        }

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
            images,
            isVerifiedPurchase: true // Logic to verify purchase can be added via Order check
        };

        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.rating =
            product.reviews.reduce((acc, item) => item.rating + acc, 0) /
            product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
};

// @desc Get "Customers Also Bought"
const getAlsoBought = async (req, res) => {
    try {
        const Order = require('../models/orderModel');
        // Find orders containing this product
        const orders = await Order.find({ 'orderItems.product': req.params.id }).select('orderItems');

        if (!orders.length) {
            return res.json([]);
        }

        // Extract all other products
        const productFrequency = {};
        orders.forEach(order => {
            order.orderItems.forEach(item => {
                if (item.product.toString() !== req.params.id) {
                    productFrequency[item.product] = (productFrequency[item.product] || 0) + 1;
                }
            });
        });

        // Sort by frequency
        const sortedProductIds = Object.keys(productFrequency).sort((a, b) => productFrequency[b] - productFrequency[a]).slice(0, 4);

        // Fetch product details
        const products = await Product.find({ _id: { $in: sortedProductIds } }).select('name price image rating numReviews');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recommendations' });
    }
};

// @desc Record Product View (Authenticated)
const recordProductView = async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findById(req.user._id);
        if (user) {
            // Remove if exists to push to front
            user.recentlyViewed = user.recentlyViewed.filter(id => id.toString() !== req.params.id);
            user.recentlyViewed.unshift(req.params.id);
            // Limit to 10
            if (user.recentlyViewed.length > 10) user.recentlyViewed.pop();
            await user.save();
            res.status(200).json({ message: 'View recorded' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc Get Recently Viewed (Authenticated)
const getMyRecentlyViewed = async (req, res) => {
    try {
        const User = require('../models/User');
        const user = await User.findById(req.user._id).populate('recentlyViewed', 'name price image rating numReviews');
        if (user) {
            res.json(user.recentlyViewed);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    deleteProduct,
    updateProduct,
    getSearchSuggestions,
    createProductReview,
    getAlsoBought,
    recordProductView,
    getMyRecentlyViewed
};
