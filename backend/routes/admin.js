const express = require('express');
const router = express.Router();
const { adminProtect } = require('../middleware/auth');
const {
    loginAdmin,
    createAdmin,
    getDashboardStats,
    getAllUsers,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/adminController');

// Public route
router.post('/login', loginAdmin);

// Protected routes (admin only)
router.post('/create', adminProtect, createAdmin);
router.get('/dashboard', adminProtect, getDashboardStats);
router.get('/users', adminProtect, getAllUsers);
router.get('/orders', adminProtect, getAllOrders);
router.put('/orders/:orderId/status', adminProtect, updateOrderStatus);

module.exports = router;
