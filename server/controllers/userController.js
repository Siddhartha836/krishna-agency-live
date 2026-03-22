const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id, sessionId) => {
    return jwt.sign({ id, sessionId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc Auth user & get token (Standard)
const authUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        if (user.isBlocked) {
            res.status(401).json({ message: 'User is blocked. Contact support.' });
            return;
        }
        const sessionId = Math.random().toString(36).substring(7);
        user.activeSessionId = sessionId;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            activeSessionId: sessionId,
            token: generateToken(user._id, sessionId)
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc OTP Request for Users
const requestUserOTP = async (req, res) => {
    const { phone } = req.body;
    let user = await User.findOne({ phone });

    if (!user) {
        // Auto-register via phone if not exists
        user = await User.create({
            name: `User_${phone.slice(-4)}`,
            email: `${phone}@krishna.placeholder`,
            phone,
            password: Math.random().toString(36).substring(7)
        });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();

    console.log(`[DIVINE OTP] Login code for ${phone}: ${otp}`);
    res.json({ message: 'OTP sent successfully', phone, otp });
};

// @desc Verify User OTP
const verifyUserOTP = async (req, res) => {
    const { phone, otp } = req.body;
    const user = await User.findOne({ phone });

    if (user && user.otp === otp && user.otpExpiry > Date.now()) {
        const sessionId = Math.random().toString(36).substring(7);
        user.otp = undefined;
        user.otpExpiry = undefined;
        user.activeSessionId = sessionId;
        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            activeSessionId: sessionId,
            token: generateToken(user._id, sessionId)
        });
    } else {
        res.status(401).json({ message: 'Invalid or expired OTP' });
    }
};

// @desc Google Direct Login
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
            password: Math.random().toString(36).substring(7)
        });
    }

    const sessionId = Math.random().toString(36).substring(7);
    user.activeSessionId = sessionId;
    await user.save();

    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        activeSessionId: sessionId,
        token: generateToken(user._id, sessionId)
    });
};

// @desc Register a new user
const registerUser = async (req, res) => {
    const { name, email, password, phone } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400).json({ message: 'User already exists' });
        return;
    }

    const user = await User.create({ name, email, password, phone });

    if (user) {
        const sessionId = Math.random().toString(36).substring(7);
        user.activeSessionId = sessionId;
        await user.save();

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            activeSessionId: sessionId,
            token: generateToken(user._id, sessionId)
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc Get user profile
const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            addresses: user.addresses,
            phone: user.phone,
            avatar: user.avatar,
            priceDropSubscriptions: user.priceDropSubscriptions,
            promotionalOptIn: user.promotionalOptIn
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Update user profile
const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.phone = req.body.phone || user.phone;
        user.avatar = req.body.avatar || user.avatar;
        if (req.body.promotionalOptIn !== undefined) {
            user.promotionalOptIn = req.body.promotionalOptIn;
        }

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
            phone: updatedUser.phone,
            avatar: updatedUser.avatar,
            points: updatedUser.points,
            token: generateToken(updatedUser._id, user.activeSessionId)
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Add new address
const addAddress = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        const address = req.body;
        if (address.isDefault) {
            user.addresses.forEach(a => a.isDefault = false);
        }
        user.addresses.push(address);
        await user.save();
        res.json(user.addresses);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Remove address
const removeAddress = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.addresses = user.addresses.filter(a => a._id.toString() !== req.params.id);
        await user.save();
        res.json(user.addresses);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Get Wishlist
const getWishlist = async (req, res) => {
    const user = await User.findById(req.user._id).populate('wishlist');
    if (user) {
        res.json(user.wishlist);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Add to Wishlist
const addToWishlist = async (req, res) => {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);
    if (user) {
        if (!user.wishlist.includes(productId)) {
            user.wishlist.push(productId);
            await user.save();
        }
        const populatedUser = await User.findById(req.user._id).populate('wishlist');
        res.json(populatedUser.wishlist);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Remove from Wishlist
const removeFromWishlist = async (req, res) => {
    const { productId } = req.params;
    const user = await User.findById(req.user._id);
    if (user) {
        user.wishlist = user.wishlist.filter(id => id.toString() !== productId);
        await user.save();
        const populatedUser = await User.findById(req.user._id).populate('wishlist');
        res.json(populatedUser.wishlist);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Get User Cart
const getCart = async (req, res) => {
    const user = await User.findById(req.user._id).populate('cart.product', 'name image price countInStock brand category');
    if (user) {
        res.json(user.cart);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Sync Cart (Replace with frontend state)
const syncCart = async (req, res) => {
    const { cartItems } = req.body; // Expects array of { product, qty, installationDetails, exchangeDetails }
    const user = await User.findById(req.user._id);

    if (user) {
        user.cart = cartItems;
        await user.save();
        res.json(user.cart);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Get all users (Admin)
const getUsers = async (req, res) => {
    const users = await User.find({});
    res.json(users);
};

// @desc Delete user (Admin)
const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Get user by ID (Admin)
const getUserById = async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Update user (Admin)
const updateUser = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.isAdmin = req.body.isAdmin !== undefined ? req.body.isAdmin : user.isAdmin;
        user.isBlocked = req.body.isBlocked !== undefined ? req.body.isBlocked : user.isBlocked;

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
            isBlocked: updatedUser.isBlocked
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// ... (previous controllers)

// @desc Subscribe to Price Drop
const subscribeToPriceDrop = async (req, res) => {
    const { productId, currentPrice } = req.body;
    const user = await User.findById(req.user._id);

    if (user) {
        // Prevent duplicate subscription
        const alreadySubscribed = user.priceDropSubscriptions.find(s => s.product.toString() === productId);
        if (alreadySubscribed) {
            alreadySubscribed.thresholdPrice = currentPrice; // Update threshold
        } else {
            user.priceDropSubscriptions.push({
                product: productId,
                thresholdPrice: currentPrice
            });
        }
        await user.save();
        res.json({ message: 'Subscribed to price drop alerts' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc Unsubscribe From Price Drop
const unsubscribeFromPriceDrop = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.priceDropSubscriptions = user.priceDropSubscriptions.filter(
            s => s.product.toString() !== req.params.productId
        );
        await user.save();
        res.json({ message: 'Unsubscribed from price drop alerts' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

module.exports = {
    authUser,
    registerUser,
    getUserProfile,
    updateUserProfile,
    requestUserOTP,
    verifyUserOTP,
    googleAuth,
    addAddress,
    removeAddress,
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    getUsers,
    deleteUser,
    getUserById,
    updateUser,
    subscribeToPriceDrop,
    unsubscribeFromPriceDrop,
    getCart,
    syncCart
};
