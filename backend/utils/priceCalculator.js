const Pricing = require('../models/Pricing');

// Default rates if DB not seeded
const defaultRates = {
    gold: { '24K': 6500, '22K': 5950, '18K': 4875, '14K': 3800 },
    silver: { '925': 80 },
    stone: {
        diamond: { perCarat: 50000 },
        ruby: { perCarat: 15000 },
        emerald: { perCarat: 12000 },
        sapphire: { perCarat: 18000 }
    }
};

const calculateJewelryPrice = async ({
    metalType, purity, metalWeight,
    hasStone = false, stoneType = 'none', stoneWeight = 0,
    makingChargePercent = 12
}) => {
    let metalRatePerGram;

    try {
        const pricing = await Pricing.findOne({ metalType, purity });
        metalRatePerGram = pricing ? (pricing.pricePerGram || pricing.ratePerGram) : (defaultRates[metalType]?.[purity] || 5000);
    } catch {
        metalRatePerGram = defaultRates[metalType]?.[purity] || 5000;
    }

    const metalPrice = Math.round(metalRatePerGram * metalWeight);
    const makingCharge = Math.round((metalPrice * makingChargePercent) / 100);

    let stonePrice = 0;
    if (hasStone && stoneType !== 'none' && stoneWeight > 0) {
        const stoneRate = defaultRates.stone[stoneType]?.perCarat || 0;
        stonePrice = Math.round(stoneRate * stoneWeight);
    }

    const subtotal = metalPrice + makingCharge + stonePrice;
    const gst = Math.round(subtotal * 0.03);
    const totalPrice = subtotal + gst;
    const advanceAmount = Math.round(totalPrice * 0.2);
    const remainingAmount = totalPrice - advanceAmount;

    return {
        metalRatePerGram,
        metalPrice,
        makingCharge,
        stonePrice,
        gst,
        totalPrice,
        advanceAmount,
        remainingAmount,
        breakdown: {
            metalWeight,
            metalType,
            purity,
            makingChargePercent
        }
    };
};

module.exports = { calculateJewelryPrice };
