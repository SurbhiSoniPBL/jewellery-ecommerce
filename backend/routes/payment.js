const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
    createPaymentOrder,
    createAdvancePaymentOrder,
    verifyPayment,
    processCODOrder,
    getRazorpayKey
} = require('../controllers/paymentController');

// Public route
router.get('/key', getRazorpayKey);

// Protected routes
router.post('/create-order', protect, createPaymentOrder);
router.post('/create-advance-order', protect, createAdvancePaymentOrder);
router.post('/verify', protect, verifyPayment);
router.post('/cod', protect, processCODOrder);

module.exports = router;
