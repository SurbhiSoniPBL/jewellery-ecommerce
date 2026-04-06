const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const CustomOrder = require('../models/CustomOrder');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay Order for Regular Order
const createPaymentOrder = async (req, res) => {
    try {
        const { orderId } = req.body;

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        if (order.paymentStatus === 'paid') {
            return res.status(400).json({ success: false, message: 'Order already paid' });
        }

        // Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: order.totalAmount * 100, // Amount in paise
            currency: 'INR',
            receipt: order.orderNumber,
            notes: {
                orderId: order._id.toString(),
                orderType: 'regular'
            }
        });

        order.razorpayOrderId = razorpayOrder.id;
        await order.save();

        res.json({
            success: true,
            data: {
                orderId: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                keyId: process.env.RAZORPAY_KEY_ID
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create Razorpay Order for Custom Order Advance (20%)
const createAdvancePaymentOrder = async (req, res) => {
    try {
        const { customOrderId } = req.body;

        const customOrder = await CustomOrder.findById(customOrderId);
        if (!customOrder) {
            return res.status(404).json({ success: false, message: 'Custom order not found' });
        }

        if (customOrder.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        if (customOrder.advancePaid) {
            return res.status(400).json({ success: false, message: 'Advance already paid' });
        }

        // Create Razorpay order for 20% advance
        const razorpayOrder = await razorpay.orders.create({
            amount: customOrder.advanceAmount * 100, // Amount in paise
            currency: 'INR',
            receipt: customOrder.orderNumber,
            notes: {
                orderId: customOrder._id.toString(),
                orderType: 'custom-advance'
            }
        });

        res.json({
            success: true,
            data: {
                orderId: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                keyId: process.env.RAZORPAY_KEY_ID,
                advanceAmount: customOrder.advanceAmount,
                totalAmount: customOrder.totalPrice
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify Payment
const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderId,
            orderType
        } = req.body;

        // Verify signature
        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ success: false, message: 'Payment verification failed' });
        }

        // Update order based on type
        if (orderType === 'regular') {
            const order = await Order.findById(orderId);
            if (order) {
                order.razorpayPaymentId = razorpay_payment_id;
                order.razorpaySignature = razorpay_signature;
                order.paymentStatus = 'paid';
                order.orderStatus = 'confirmed';
                await order.save();
            }
        } else if (orderType === 'custom-advance') {
            const customOrder = await CustomOrder.findById(orderId);
            if (customOrder) {
                customOrder.advancePaid = true;
                customOrder.advancePaymentId = razorpay_payment_id;
                customOrder.status = 'confirmed';
                await customOrder.save();
            }
        }

        res.json({
            success: true,
            message: 'Payment verified successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Process COD Order
const processCODOrder = async (req, res) => {
    try {
        const { orderId } = req.body;

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        if (order.paymentMethod !== 'COD') {
            return res.status(400).json({ success: false, message: 'This order is not COD' });
        }

        order.orderStatus = 'confirmed';
        await order.save();

        res.json({
            success: true,
            message: 'COD order confirmed. Pay on delivery.',
            data: order
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Razorpay Key (for frontend)
const getRazorpayKey = async (req, res) => {
    res.json({
        success: true,
        keyId: process.env.RAZORPAY_KEY_ID
    });
};

module.exports = {
    createPaymentOrder,
    createAdvancePaymentOrder,
    verifyPayment,
    processCODOrder,
    getRazorpayKey
};
