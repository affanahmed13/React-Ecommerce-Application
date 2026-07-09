const express = require('express');
const { createOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus, payOrder } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createOrder);
router.get('/mine', protect, getMyOrders);
router.get('/all', protect, admin, getAllOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/pay', protect, payOrder);
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;
