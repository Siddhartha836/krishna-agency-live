const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const Razorpay = require('razorpay');
const { sendOrderConfirmation, sendStatusUpdate } = require('../utils/notification');

// @desc Create new order
const addOrderItems = async (req, res) => {
    const { orderItems, shippingAddress, paymentMethod, itemsPrice, shippingPrice, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).json({ message: 'No order items' });
        return;
    } else {
        // 1. Verify Stock & Deduct
        for (const item of orderItems) {
            const product = await Product.findById(item.product);
            if (!product) {
                res.status(404).json({ message: `Product not found: ${item.name}` });
                return;
            }
            if (product.hasVariants && item.selectedVariant) {
                // Find matching variant. Mongoose Map uses .get()
                const variant = product.variants.find(v => {
                    return Object.entries(item.selectedVariant).every(([key, val]) => v.attributes && v.attributes.get(key) === val);
                });

                if (!variant) {
                    return res.status(400).json({ message: `Selected variant for ${item.name} not available or invalid.` });
                }
                if (variant.countInStock < item.qty) {
                    return res.status(400).json({ message: `Insufficient stock for selected variant of ${item.name}.` });
                }
                variant.countInStock -= item.qty;
                product.countInStock = Math.max(0, product.countInStock - item.qty); // Keep total sync
            } else {
                if (product.countInStock < item.qty) {
                    res.status(400).json({ message: `Insufficient stock for ${item.name}` });
                    return;
                }
                // Deduct Stock
                product.countInStock -= item.qty;
            }
            await product.save();
        }

        const order = new Order({
            user: req.user._id,
            orderItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            shippingPrice,
            totalPrice,
            orderStatus: 'Placed',
            timeline: [{
                status: 'Placed',
                description: 'Order placed successfully.'
            }]
        });

        const createdOrder = await order.save();

        // Send Notification
        sendOrderConfirmation(createdOrder, req.user);

        res.status(201).json(createdOrder);
    }
};

// @desc Update Order Status (Admin/System)
const updateOrderStatus = async (req, res) => {
    const { status, description } = req.body;
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');

    if (order) {
        order.orderStatus = status;
        order.timeline.push({
            status,
            description: description || `Order status updated to ${status}`
        });

        if (status === 'Delivered') {
            order.isDelivered = true;
            order.deliveredAt = Date.now();
        }

        const updatedOrder = await order.save();

        // Send Notification
        if (order.user) {
            sendStatusUpdate(updatedOrder, order.user);
        }

        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc Cancel Order (User)
const cancelOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        if (order.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            res.status(401);
            throw new Error('Not authorized');
        }

        if (['Shipped', 'Out for Delivery', 'Delivered'].includes(order.orderStatus)) {
            res.status(400).json({ message: 'Cannot cancel order at this stage.' });
            return;
        }

        order.orderStatus = 'Cancelled';
        order.timeline.push({
            status: 'Cancelled',
            description: 'Order cancelled by user.'
        });

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc Return Order (User)
const returnOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        if (order.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized');
        }

        if (order.orderStatus !== 'Delivered') {
            res.status(400).json({ message: 'Only delivered orders can be returned.' });
            return;
        }

        // Logic check for return window (e.g., 7 days) can be added here

        order.orderStatus = 'Returned'; // Or 'Return Requested'
        order.timeline.push({
            status: 'Return Requested',
            description: 'Return request initiated by user.'
        });

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc Create Razorpay Order
const createRazorpayOrder = async (req, res) => {
    const instance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const options = {
        amount: req.body.amount * 100, // amount in smallest currency unit
        currency: "INR",
        receipt: `receipt_order_${Date.now()}`
    };

    instance.orders.create(options, function (err, order) {
        if (err) {
            return res.status(500).json({ message: 'Razorpay Error', error: err });
        }
        res.json(order);
    });
};

// @desc Verify Razorpay Payment (Security Check)
const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');

    if (generated_signature === razorpay_signature) {
        // Payment is authentic
        const order = await Order.findById(orderId);
        if (order) {
            order.isPaid = true;
            order.paidAt = Date.now();
            order.paymentResult = {
                id: razorpay_payment_id,
                status: 'paid',
                update_time: Date.now(),
                email_address: req.user.email
            };
            // If it was just 'Placed', move to 'Processing'
            if (order.orderStatus === 'Placed') {
                order.orderStatus = 'Processing';
                order.timeline.push({
                    status: 'Processing',
                    description: 'Payment verified. Order checking initiated.'
                });
            }

            const updatedOrder = await order.save();
            res.json({ status: 'success', order: updatedOrder });
        } else {
            res.status(404).json({ message: 'Order not found for payment update' });
        }
    } else {
        res.status(400).json({ status: 'failure', message: 'Invalid Signature' });
    }
};

// @desc Get order by ID
const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (order) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc Get logged in user orders
const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
};

// @desc Get all orders (Admin)
const getOrders = async (req, res) => {
    const orders = await Order.find({}).populate('user', 'id name').sort({ createdAt: -1 });
    res.json(orders);
};

module.exports = {
    addOrderItems,
    createRazorpayOrder,
    getOrderById,
    getMyOrders,
    getOrders,
    updateOrderStatus,
    cancelOrder,
    returnOrder,
    verifyPayment
};
