const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/suggestions').get(getSearchSuggestions);
router.route('/recently-viewed').get(protect, getMyRecentlyViewed);

router.route('/')
    .get(getProducts)
    .post(protect, admin, createProduct);

router.route('/:id')
    .get(getProductById)
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct);

router.route('/:id/reviews').post(protect, createProductReview);
router.route('/:id/also-bought').get(getAlsoBought);
router.route('/:id/view').post(protect, recordProductView);

module.exports = router;
