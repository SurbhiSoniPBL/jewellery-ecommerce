const Pricing = require('../models/Pricing');

// Get All Prices
const getAllPrices = async (req, res) => {
    try {
        const prices = await Pricing.find().sort({ metalType: 1, purity: 1 });
        res.json({ success: true, data: prices });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Price by Metal Type
const getPriceByMetal = async (req, res) => {
    try {
        const { metalType } = req.params;
        const prices = await Pricing.find({ metalType }).sort({ purity: 1 });

        if (prices.length === 0) {
            return res.status(404).json({ success: false, message: 'Prices not found for this metal' });
        }

        res.json({ success: true, data: prices });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create Price (Admin)
const createPrice = async (req, res) => {
    try {
        const { metalType, purity, pricePerGram, pricePerCarat, notes } = req.body;

        if (!metalType || !purity) {
            return res.status(400).json({ success: false, message: 'Metal type and purity are required' });
        }

        // Check if price already exists
        const existingPrice = await Pricing.findOne({ metalType, purity });
        if (existingPrice) {
            return res.status(400).json({ success: false, message: 'Price already exists for this combination. Use update instead.' });
        }

        const priceData = {
            metalType,
            purity,
            updatedBy: req.admin._id,
            notes
        };

        if (metalType === 'diamond') {
            if (!pricePerCarat) {
                return res.status(400).json({ success: false, message: 'Price per carat is required for diamond' });
            }
            priceData.pricePerCarat = pricePerCarat;
        } else {
            if (!pricePerGram) {
                return res.status(400).json({ success: false, message: 'Price per gram is required' });
            }
            priceData.pricePerGram = pricePerGram;
        }

        const price = await Pricing.create(priceData);

        res.status(201).json({
            success: true,
            message: 'Price created successfully',
            data: price
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Price (Admin)
const updatePrice = async (req, res) => {
    try {
        const { pricePerGram, pricePerCarat, notes } = req.body;

        const price = await Pricing.findById(req.params.id);
        if (!price) {
            return res.status(404).json({ success: false, message: 'Price not found' });
        }

        if (price.metalType === 'diamond') {
            if (pricePerCarat) price.pricePerCarat = pricePerCarat;
        } else {
            if (pricePerGram) price.pricePerGram = pricePerGram;
        }

        if (notes) price.notes = notes;
        price.updatedBy = req.admin._id;

        await price.save();

        res.json({
            success: true,
            message: 'Price updated successfully',
            data: price
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Price (Admin)
const deletePrice = async (req, res) => {
    try {
        const price = await Pricing.findById(req.params.id);
        if (!price) {
            return res.status(404).json({ success: false, message: 'Price not found' });
        }

        await Pricing.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Price deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Seed Default Prices (Admin - run once)
const seedPrices = async (req, res) => {
    try {
        const defaultPrices = [
            { metalType: 'gold', purity: '24K', pricePerGram: 7200 },
            { metalType: 'gold', purity: '22K', pricePerGram: 6600 },
            { metalType: 'gold', purity: '18K', pricePerGram: 5400 },
            { metalType: 'gold', purity: '14K', pricePerGram: 4200 },
            { metalType: 'silver', purity: '925', pricePerGram: 85 },
            { metalType: 'diamond', purity: 'per-carat', pricePerCarat: 55000 }
        ];

        for (const priceData of defaultPrices) {
            const exists = await Pricing.findOne({ 
                metalType: priceData.metalType, 
                purity: priceData.purity 
            });

            if (!exists) {
                await Pricing.create({
                    ...priceData,
                    updatedBy: req.admin._id
                });
            }
        }

        const allPrices = await Pricing.find();
        res.json({
            success: true,
            message: 'Default prices seeded successfully',
            data: allPrices
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAllPrices,
    getPriceByMetal,
    createPrice,
    updatePrice,
    deletePrice,
    seedPrices
};
