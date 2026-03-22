const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/userController');

const {
    requestAdminOTP,
    verifyAdminOTP,
    checkApprovalStatus,
    approveAccessRequest,
    getMyPendingRequests,
    adminLogout,
    sendPromo
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/login', authUser);
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);
router.route('/')
    .post(registerUser)
    .get(protect, admin, getUsers);

// Address Routes
router.route('/address').post(protect, addAddress);
router.route('/address/:id').delete(protect, removeAddress);

// Cart Routes
router.route('/cart').get(protect, getCart).put(protect, syncCart);

// Wishlist Routes
router.route('/wishlist')
    .get(protect, getWishlist)
    .post(protect, addToWishlist);
router.route('/wishlist/:productId').delete(protect, removeFromWishlist);

// General User Auth (OTP & Google)
router.post('/otp-request', requestUserOTP);
router.post('/otp-verify', verifyUserOTP);
router.post('/google-auth', googleAuth);

// Admin Specific OTP & Access Routes
router.post('/admin/otp-request', requestAdminOTP);
router.post('/admin/otp-verify', verifyAdminOTP);
router.get('/admin/approval-status/:requesterId', checkApprovalStatus);
router.post('/admin/approve', protect, admin, approveAccessRequest);
router.get('/admin/requests', protect, admin, getMyPendingRequests);
router.post('/admin/logout', protect, admin, adminLogout);

// Promotional Emails (Admin)
router.post('/admin/send-promo', protect, admin, sendPromo);

// Price Drop Alerts (User)
router.route('/price-drop').post(protect, subscribeToPriceDrop);
router.route('/price-drop/:productId').delete(protect, unsubscribeFromPriceDrop);

// Admin User Management (Keep this last as it has :id param)
router.route('/:id')
    .delete(protect, admin, deleteUser)
    .get(protect, admin, getUserById)
    .put(protect, admin, updateUser);

module.exports = router;
