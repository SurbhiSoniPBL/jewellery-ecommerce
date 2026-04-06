const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema({
    metalType: {
        type: String,
        enum: ['gold', 'silver', 'diamond'],
        required: true
    },
    purity: {
        type: String,
        enum: ['24K', '22K', '18K', '14K', '925', 'per-carat'],
        required: true
    },
    pricePerGram: {
        type: Number,
        required: function() {
            return this.metalType !== 'diamond';
        }
    },
    pricePerCarat: {
        type: Number,
        required: function() {
            return this.metalType === 'diamond';
        }
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    },
    notes: {
        type: String
    }
}, { timestamps: true });

// Compound index for unique metal-purity combination
pricingSchema.index({ metalType: 1, purity: 1 }, { unique: true });

module.exports = mongoose.model('Pricing', pricingSchema);
