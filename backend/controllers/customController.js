const CustomOrder = require('../models/CustomOrder');
const { calculateJewelryPrice } = require('../utils/priceCalculator');
const { validateAddress } = require('../utils/validators');

// Calculate Custom Jewelry Price
const calculatePrice = async (req, res) => {
    try {
        const {
            metalType, purity, metalWeight,
            hasStone, stoneType, stoneWeight,
            makingChargePercent
        } = req.body;

        if (!metalType || !purity || !metalWeight) {
            return res.status(400).json({
                success: false,
                message: 'Metal type, purity and weight are required'
            });
        }

        const priceData = await calculateJewelryPrice({
            metalType,
            purity,
            metalWeight: parseFloat(metalWeight),
            hasStone: hasStone || false,
            stoneType: stoneType || 'none',
            stoneWeight: parseFloat(stoneWeight) || 0,
            makingChargePercent: makingChargePercent || 12
        });

        res.json({
            success: true,
            data: priceData
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create Custom Order
const createCustomOrder = async (req, res) => {
    try {
        const {
            jewelryType, gender, metalType, purity, metalWeight,
            hasStone, stoneType, stoneWeight, stonePieces,
            designDescription, referenceImages, size, shippingAddress
        } = req.body;

        // Validate required fields
        if (!jewelryType || !gender || !metalType || !purity || !metalWeight || !designDescription) {
            return res.status(400).json({
                success: false,
                message: 'Please fill all required fields'
            });
        }

        // Validate address
        const addressErrors = validateAddress(shippingAddress);
        if (addressErrors.length > 0) {
            return res.status(400).json({ success: false, message: addressErrors.join(', ') });
        }

        // Calculate price
        const priceData = await calculateJewelryPrice({
            metalType,
            purity,
            metalWeight: parseFloat(metalWeight),
            hasStone: hasStone || false,
            stoneType: stoneType || 'none',
            stoneWeight: parseFloat(stoneWeight) || 0,
            makingChargePercent: 15 // Higher making charge for custom orders
        });

        const customOrder = await CustomOrder.create({
            user: req.user._id,
            jewelryType,
            gender,
            metalType,
            purity,
            metalWeight: parseFloat(metalWeight),
            hasStone: hasStone || false,
            stoneType: stoneType || 'none',
            stoneWeight: parseFloat(stoneWeight) || 0,
            stonePieces: stonePieces || 0,
            designDescription,
            referenceImages: referenceImages || [],
            size,
            metalPrice: priceData.metalPrice,
            stonePrice: priceData.stonePrice,
            makingCharge: priceData.makingCharge,
            totalPrice: priceData.totalPrice,
            advanceAmount: priceData.advanceAmount,
            remainingAmount: priceData.remainingAmount,
            shippingAddress,
            // status: 'confirmed'
            status: 'confirmed' // Will update to pending-advance after advance payment is done
        });

        res.status(201).json({
            success: true,
            message: 'Custom order created. Please pay 20% advance to confirm.',
            data: {
                order: customOrder,
                priceBreakdown: priceData
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get My Custom Orders
const getMyCustomOrders = async (req, res) => {
    try {
        const orders = await CustomOrder.find({ user: req.user._id })
            .sort({ createdAt: -1 });

        res.json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Custom Order by ID
const getCustomOrderById = async (req, res) => {
    try {
        const order = await CustomOrder.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        res.json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Cancel Custom Order (only if advance not paid)
const cancelCustomOrder = async (req, res) => {
    try {
        const order = await CustomOrder.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        if (order.advancePaid) {
            return res.status(400).json({
                success: false,
                message: 'Cannot cancel order after advance payment. Please contact support.'
            });
        }

        order.status = 'cancelled';
        await order.save();

        res.json({ success: true, message: 'Custom order cancelled', data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get All Custom Orders
const getAllCustomOrders = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const status = req.query.status;

        let query = {};
        if (status) query.status = status;

        const orders = await CustomOrder.find(query)
            .populate('user', 'name email phone')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await CustomOrder.countDocuments(query);

        res.json({
            success: true,
            data: orders,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Update Custom Order Status
const updateCustomOrderStatus = async (req, res) => {
    try {
        const { status, adminNotes, estimatedDeliveryDays } = req.body;
        const order = await CustomOrder.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        if (status) order.status = status;
        if (adminNotes) order.adminNotes = adminNotes;
        if (estimatedDeliveryDays) order.estimatedDeliveryDays = estimatedDeliveryDays;

        await order.save();

        res.json({ success: true, message: 'Order updated', data: order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    calculatePrice,
    createCustomOrder,
    getMyCustomOrders,
    getCustomOrderById,
    cancelCustomOrder,
    getAllCustomOrders,
    updateCustomOrderStatus
};
