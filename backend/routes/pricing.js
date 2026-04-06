const express = require('express');
const router = express.Router();
const { adminProtect } = require('../middleware/auth');
const {
    getAllPrices,
    getPriceByMetal,
    createPrice,
    updatePrice,
    deletePrice,
    seedPrices
} = require('../controllers/pricingController');

// Public routes
router.get('/', getAllPrices);
router.get('/:metalType', getPriceByMetal);

// Admin routes
router.post('/', adminProtect, createPrice);
router.put('/:id', adminProtect, updatePrice);
router.delete('/:id', adminProtect, deletePrice);
router.post('/seed', adminProtect, seedPrices);

module.exports = router;
