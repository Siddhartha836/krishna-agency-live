const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const User = require('../models/User'); // Assuming User model is User.js as determined before

// @desc Get Dashboard Stats
// @route GET /api/dashboard
// @access Private/Admin
const getDashboardStats = async (req, res) => {
    try {
        // 1. Total Users
        const usersCount = await User.countDocuments();

        // 2. Total Products
        const productsCount = await Product.countDocuments();

        // 3. Total Orders
        const ordersCount = await Order.countDocuments();

        // 4. Total Sales (only delivered or paid orders?)
        // Let's take all placed orders as revenue for now, or maybe only 'Packed', 'Shipped', 'Delivered'.
        // For simplicity, let's sum 'totalPrice' of all orders that are NOT cancelled.
        const orders = await Order.find({ orderStatus: { $ne: 'Cancelled' } });
        const totalSales = orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);

        // 5. Recent Orders
        const recentOrders = await Order.find({})
            .limit(5)
            .sort({ createdAt: -1 })
            .populate('user', 'name');

        res.json({
            usersCount,
            productsCount,
            ordersCount,
            totalSales,
            recentOrders
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = { getDashboardStats };
