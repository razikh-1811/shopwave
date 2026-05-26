const express = require('express');
const router = express.Router();
const {
  getProducts, getFeaturedProducts, getProduct, createProduct,
  updateProduct, deleteProduct, addReview, adminGetAllProducts,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/admin/all', protect, authorize('admin'), adminGetAllProducts);
router.get('/:id', getProduct);
router.post('/', protect, authorize('admin'), createProduct);
router.put('/:id', protect, authorize('admin'), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
