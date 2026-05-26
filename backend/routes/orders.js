const express = require('express');
const router = express.Router();
const {
  createOrder, getMyOrders, getOrder, markAsPaid,
  getAllOrders, updateOrderStatus, getOrderStats,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);
router.get('/admin/stats', protect, authorize('admin'), getOrderStats);
router.get('/', protect, authorize('admin'), getAllOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/pay', protect, markAsPaid);
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

module.exports = router;
