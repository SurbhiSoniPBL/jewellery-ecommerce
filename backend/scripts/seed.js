const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: '../.env' });

const Admin = require('../models/Admin');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Pricing = require('../models/Pricing');

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/legacy_lathe');
    console.log('MongoDB Connected');
};

const seedData = async () => {
    await connectDB();

    // Clear existing data
    await Admin.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Pricing.deleteMany({});

    console.log('Cleared existing data');

    // Create Admin
    const admin = await Admin.create({
        name: 'Admin',
        email: 'admin@legacylathe.in',
        password: 'admin123',
        role: 'superadmin'
    });
    console.log('Admin created: admin@legacylathe.in / admin123');

    // Create Categories
    const categories = await Category.insertMany([
        { name: 'Rings', slug: 'rings', gender: 'unisex' },
        { name: 'Necklaces', slug: 'necklaces', gender: 'women' },
        { name: 'Earrings', slug: 'earrings', gender: 'women' },
        { name: 'Bangles', slug: 'bangles', gender: 'women' },
        { name: 'Bracelets', slug: 'bracelets', gender: 'unisex' },
        { name: 'Chains', slug: 'chains', gender: 'men' },
    ]);
    console.log('Categories created');

    const catMap = {};
    categories.forEach(c => { catMap[c.slug] = c._id; });

    // Create Pricing
    await Pricing.insertMany([
        { metalType: 'gold', purity: '24K', pricePerGram: 6500 },
        { metalType: 'gold', purity: '22K', pricePerGram: 5950 },
        { metalType: 'gold', purity: '18K', pricePerGram: 4875 },
        { metalType: 'gold', purity: '14K', pricePerGram: 3800 },
        { metalType: 'silver', purity: '925', pricePerGram: 80 },
    ]);
    console.log('Pricing created');

    // Create Products
    const products = [
        {
            name: 'Royal Gold Necklace',
            description: 'A stunning 22K gold necklace with intricate traditional design. Perfect for weddings and special occasions. Handcrafted by master artisans.',
            images: ['/images/products/gold-necklace.jpg'],
            category: catMap['necklaces'],
            gender: 'women',
            metalType: 'gold',
            purity: '22K',
            weight: 45,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 12,
            basePrice: 267750,
            totalPrice: 125000,
            inStock: true,
            stockQuantity: 5,
            tags: ['wedding', 'traditional', 'gold']
        },
        {
            name: 'Diamond Solitaire Ring',
            description: 'An elegant 18K gold ring featuring a brilliant-cut solitaire diamond. The perfect symbol of eternal love and commitment.',
            images: ['/images/products/diamond-ring.jpg'],
            category: catMap['rings'],
            gender: 'women',
            metalType: 'gold',
            purity: '18K',
            weight: 5,
            hasStone: true,
            stoneType: 'diamond',
            stoneWeight: 0.5,
            stonePieces: 1,
            makingChargePercent: 14,
            basePrice: 75000,
            totalPrice: 85000,
            inStock: true,
            stockQuantity: 3,
            tags: ['diamond', 'engagement', 'ring']
        },
        {
            name: 'Traditional Bangles Set',
            description: 'A set of 4 traditional 22K gold bangles with beautiful engraved patterns. Each bangle is a masterpiece of Indian craftsmanship.',
            images: ['/images/products/gold-bangle.jpg'],
            category: catMap['bangles'],
            gender: 'women',
            metalType: 'gold',
            purity: '22K',
            weight: 60,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 10,
            basePrice: 85000,
            totalPrice: 95000,
            inStock: true,
            stockQuantity: 4,
            tags: ['bangles', 'traditional', 'set']
        },
        {
            name: "Men's Classic Chain",
            description: "A classic 22K gold chain for men. The perfect accessory that adds a touch of elegance to any outfit.",
            images: ['/images/products/gold-chain.jpg'],
            category: catMap['chains'],
            gender: 'men',
            metalType: 'gold',
            purity: '22K',
            weight: 35,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 8,
            basePrice: 70000,
            totalPrice: 78000,
            inStock: true,
            stockQuantity: 6,
            tags: ['chain', 'men', 'gold']
        },
        {
            name: 'Elegant Jhumka Earrings',
            description: 'Traditional South Indian style jhumka earrings in 22K gold. Features intricate filigree work and small gold beads.',
            images: ['/images/products/gold-earrings.jpg'],
            category: catMap['earrings'],
            gender: 'women',
            metalType: 'gold',
            purity: '22K',
            weight: 18,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 14,
            basePrice: 40000,
            totalPrice: 45000,
            inStock: true,
            stockQuantity: 8,
            tags: ['earrings', 'jhumka', 'traditional']
        },
        {
            name: "Men's Gold Bracelet",
            description: 'A sophisticated 22K gold bracelet for men with a modern link design. Comfortable to wear and makes a bold statement.',
            images: ['/images/products/gold-bracelet.jpg'],
            category: catMap['bracelets'],
            gender: 'men',
            metalType: 'gold',
            purity: '22K',
            weight: 28,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 10,
            basePrice: 58000,
            totalPrice: 65000,
            inStock: true,
            stockQuantity: 4,
            tags: ['bracelet', 'men', 'gold']
        },
        {
            name: 'Silver Statement Ring',
            description: 'A beautiful 925 sterling silver ring with an oxidized finish and semi-precious stone setting.',
            images: ['/images/products/silver-ring.jpg'],
            category: catMap['rings'],
            gender: 'women',
            metalType: 'silver',
            purity: '925',
            weight: 8,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 20,
            basePrice: 7500,
            totalPrice: 8500,
            inStock: true,
            stockQuantity: 10,
            tags: ['silver', 'ring', 'statement']
        },
        {
            name: 'Gold Wedding Ring',
            description: 'A classic 22K gold wedding band for men. Simple, elegant, and timeless design.',
            images: ['/images/products/gold-ring.jpg'],
            category: catMap['rings'],
            gender: 'men',
            metalType: 'gold',
            purity: '22K',
            weight: 8,
            hasStone: false,
            stoneType: 'none',
            makingChargePercent: 10,
            basePrice: 30000,
            totalPrice: 35000,
            inStock: true,
            stockQuantity: 7,
            tags: ['wedding', 'men', 'ring']
        }
    ];

    for (const p of products) {
    await Product.create(p);
}    console.log('Products created');

    console.log('\n✅ Seed completed successfully!');
    console.log('Admin credentials: admin@legacylathe.in / admin123');
    process.exit(0);
};

seedData().catch(err => {
    console.error('Seed error:', err);
    process.exit(1);
});

