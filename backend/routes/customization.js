const express = require('express');
const router = express.Router();
const { protect, adminProtect } = require('../middleware/auth');
const {
    calculatePrice,
    createCustomOrder,
    getMyCustomOrders,
    getCustomOrderById,
    cancelCustomOrder,
    getAllCustomOrders,
    updateCustomOrderStatus
} = require('../controllers/customController');

// Public route for price calculation preview
router.post('/calculate', calculatePrice);

// Protected user routes
router.post('/order', protect, createCustomOrder);
router.get('/my-orders', protect, getMyCustomOrders);
router.get('/order/:id', protect, getCustomOrderById);
router.put('/order/:id/cancel', protect, cancelCustomOrder);

// Admin routes
router.get('/admin/orders', adminProtect, getAllCustomOrders);
router.put('/admin/order/:id', adminProtect, updateCustomOrderStatus);

module.exports = router;

