const Product = require('../models/Product');
const { calculateJewelryPrice } = require('../utils/priceCalculator');

// Get All Products
const getProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;

        // Build filter query
        let query = { inStock: true };

        // Text search
        if (req.query.search) {
            query.$or = [
                { name: { $regex: req.query.search, $options: 'i' } },
                { description: { $regex: req.query.search, $options: 'i' } },
                { tags: { $in: [new RegExp(req.query.search, 'i')] } }
            ];
        }

        if (req.query.category) query.category = req.query.category;
        if (req.query.gender) query.gender = req.query.gender;
        if (req.query.metalType) query.metalType = req.query.metalType;
        if (req.query.purity) query.purity = req.query.purity;
        if (req.query.hasStone) query.hasStone = req.query.hasStone === 'true';

        // Price range filter
        if (req.query.minPrice || req.query.maxPrice) {
            query.totalPrice = {};
            if (req.query.minPrice) query.totalPrice.$gte = parseInt(req.query.minPrice);
            if (req.query.maxPrice) query.totalPrice.$lte = parseInt(req.query.maxPrice);
        }

        // Sort options
        let sort = { createdAt: -1 };
        if (req.query.sort === 'price_low') sort = { totalPrice: 1 };
        if (req.query.sort === 'price_high') sort = { totalPrice: -1 };
        if (req.query.sort === 'newest') sort = { createdAt: -1 };

        const products = await Product.find(query)
            .populate('category', 'name slug')
            .sort(sort)
            .skip(skip)
            .limit(limit);

        const total = await Product.countDocuments(query);

        res.json({
            success: true,
            data: products,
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

// Get Single Product
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('category', 'name slug');

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        res.json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create Product (Admin)
const createProduct = async (req, res) => {
    try {
        const {
            name, description, images, category, gender,
            metalType, purity, weight, hasStone, stoneType,
            stoneWeight, stonePieces, makingChargePercent, stockQuantity, tags
        } = req.body;

        // Calculate price
        const priceData = await calculateJewelryPrice({
            metalType,
            purity,
            metalWeight: weight,
            hasStone,
            stoneType,
            stoneWeight: stoneWeight || 0,
            makingChargePercent: makingChargePercent || 12
        });

        const product = await Product.create({
            name,
            description,
            images: images || [],
            category,
            gender,
            metalType,
            purity,
            weight,
            hasStone: hasStone || false,
            stoneType: stoneType || 'none',
            stoneWeight: stoneWeight || 0,
            stonePieces: stonePieces || 0,
            makingChargePercent: makingChargePercent || 12,
            basePrice: priceData.metalPrice + priceData.stonePrice,
            totalPrice: priceData.totalPrice,
            stockQuantity: stockQuantity || 1,
            tags: tags || []
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Product (Admin)
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        const updateFields = req.body;

        // Recalculate price if relevant fields changed
        if (updateFields.metalType || updateFields.purity || updateFields.weight ||
            updateFields.hasStone || updateFields.stoneWeight || updateFields.makingChargePercent) {
            
            const priceData = await calculateJewelryPrice({
                metalType: updateFields.metalType || product.metalType,
                purity: updateFields.purity || product.purity,
                metalWeight: updateFields.weight || product.weight,
                hasStone: updateFields.hasStone !== undefined ? updateFields.hasStone : product.hasStone,
                stoneType: updateFields.stoneType || product.stoneType,
                stoneWeight: updateFields.stoneWeight || product.stoneWeight,
                makingChargePercent: updateFields.makingChargePercent || product.makingChargePercent
            });

            updateFields.basePrice = priceData.metalPrice + priceData.stonePrice;
            updateFields.totalPrice = priceData.totalPrice;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            updateFields,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Product updated successfully',
            data: updatedProduct
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Product (Admin)
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        await Product.findByIdAndDelete(req.params.id);

        res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Search Products
const searchProducts = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ success: false, message: 'Search query required' });
        }

        const products = await Product.find({
            inStock: true,
            $or: [
                { name: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
                { tags: { $in: [new RegExp(q, 'i')] } }
            ]
        })
        .populate('category', 'name slug')
        .limit(20);

        res.json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts
};
