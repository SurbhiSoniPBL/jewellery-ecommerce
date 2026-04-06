const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter product name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please enter product description']
    },
    images: [{
        type: String
    }],
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    gender: {
        type: String,
        enum: ['men', 'women', 'unisex'],
        required: true
    },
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
    weight: {
        type: Number,
        required: [true, 'Please enter weight in grams']
    },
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
    makingChargePercent: {
        type: Number,
        default: 12
    },
    basePrice: {
        type: Number,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    inStock: {
        type: Boolean,
        default: true
    },
    stockQuantity: {
        type: Number,
        default: 1
    },
    sku: {
        type: String,
        unique: true
    },
    tags: [{
        type: String
    }]
}, { timestamps: true });

// Generate SKU before saving
productSchema.pre('save', function(next) {
    if (!this.sku) {
        this.sku = 'LL-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
    }
    next();
});

module.exports = mongoose.model('Product', productSchema);
