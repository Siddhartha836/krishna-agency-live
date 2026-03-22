const express = require('express');
const router = express.Router();
const {
    addOrderItems,
    createRazorpayOrder,
    getOrderById,
    getMyOrders,
    updateOrderStatus,
    cancelOrder,
    returnOrder,
    getOrders,
    verifyPayment
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.route('/myorders').get(protect, getMyOrders);
router.route('/razorpay').post(protect, createRazorpayOrder);
router.route('/razorpay/verify').post(protect, verifyPayment);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/status').put(protect, admin, updateOrderStatus);
router.route('/:id/cancel').put(protect, cancelOrder);
router.route('/:id/return').put(protect, returnOrder);

module.exports = router;
