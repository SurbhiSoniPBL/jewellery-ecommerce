const mongoose = require('mongoose');

const customOrderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    orderNumber: {
        type: String,
        unique: true
    },
    // Jewelry Specifications
    jewelryType: {
        type: String,
        enum: ['ring', 'bracelet', 'necklace', 'chain', 'bangle', 'pendant', 'earring'],
        required: true
    },
    gender: {
        type: String,
        enum: ['men', 'women', 'unisex'],
        required: true
    },
    // Metal Details
    metalType: {
        type: String,
        enum: ['gold', 'silver'],
        required: true
    },
    purity: {
        type: String,
        enum: ['24K', '22K', '18K', '14K', '925'],
        required: true
    },
    metalWeight: {
        type: Number,
        required: true
    },
    // Stone Details
    hasStone: {
        type: Boolean,
        default: false
    },
    stoneType: {
        type: String,
        enum: ['diamond', 'ruby', 'emerald', 'sapphire', 'none'],
        default: 'none'
    },
    stoneWeight: {
        type: Number,
        default: 0
    },
    stonePieces: {
        type: Number,
        default: 0
    },
    // Design Details
    designDescription: {
        type: String,
        required: true
    },
    referenceImages: [{
        type: String
    }],
    size: String,
    // Price Breakdown (in INR)
    metalPrice: {
        type: Number,
        required: true
    },
    stonePrice: {
        type: Number,
        default: 0
    },
    makingCharge: {
        type: Number,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    // Advance Payment (20%)
    advanceAmount: {
        type: Number,
        required: true
    },
    advancePaid: {
        type: Boolean,
        default: false
    },
    advancePaymentId: String,
    remainingAmount: {
        type: Number,
        required: true
    },
    // Shipping Address
    shippingAddress: {
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        addressLine1: { type: String, required: true },
        addressLine2: String,
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true },
        landmark: String
    },
    // Status
    status: {
        type: String,
        enum: ['quote', 'pending-advance', 'confirmed', 'designing', 'in-production', 'quality-check', 'ready', 'shipped', 'delivered', 'cancelled'],
        default: 'quote'
    },
    estimatedDeliveryDays: {
        type: Number,
        default: 15
    },
    adminNotes: String
}, { timestamps: true });

// Generate custom order number
customOrderSchema.pre('save', function(next) {
    if (!this.orderNumber) {
        this.orderNumber = 'LLC' + Date.now() + Math.random().toString(36).substr(2, 4).toUpperCase();
    }
    next();
});

module.exports = mongoose.model('CustomOrder', customOrderSchema);



