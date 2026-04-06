const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { isValidEmail, isValidPhone, isValidPassword, validateAddress } = require('../utils/validators');

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d'
    });
};

// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, gender } = req.body;

        // Validations
        if (!name || !email || !password || !phone) {
            return res.status(400).json({ success: false, message: 'Please fill all required fields' });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ success: false, message: 'Please enter a valid email' });
        }

        if (!isValidPhone(phone)) {
            return res.status(400).json({ success: false, message: 'Please enter a valid 10-digit phone number' });
        }

        if (!isValidPassword(password)) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists with this email' });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            phone,
            gender
        });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please enter email and password' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        if (!user.isActive) {
            return res.status(401).json({ success: false, message: 'Account is deactivated' });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const { name, phone, gender } = req.body;
        const user = await User.findById(req.user._id);

        if (name) user.name = name;
        if (phone) {
            if (!isValidPhone(phone)) {
                return res.status(400).json({ success: false, message: 'Invalid phone number' });
            }
            user.phone = phone;
        }
        if (gender) user.gender = gender;

        await user.save();
        res.json({ success: true, message: 'Profile updated', data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add Address
const addAddress = async (req, res) => {
    try {
        const errors = validateAddress(req.body);
        if (errors.length > 0) {
            return res.status(400).json({ success: false, message: errors.join(', ') });
        }

        const user = await User.findById(req.user._id);
        
        // If first address, make it default
        if (user.addresses.length === 0) {
            req.body.isDefault = true;
        }

        user.addresses.push(req.body);
        await user.save();

        res.status(201).json({ success: true, message: 'Address added', data: user.addresses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Address
const updateAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const user = await User.findById(req.user._id);

        const address = user.addresses.id(addressId);
        if (!address) {
            return res.status(404).json({ success: false, message: 'Address not found' });
        }

        Object.assign(address, req.body);
        await user.save();

        res.json({ success: true, message: 'Address updated', data: user.addresses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Address
const deleteAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const user = await User.findById(req.user._id);

        user.addresses.pull(addressId);
        await user.save();

        res.json({ success: true, message: 'Address deleted', data: user.addresses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Change Password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user._id);

        const isMatch = await user.matchPassword(currentPassword);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Current password is incorrect' });
        }

        if (!isValidPassword(newPassword)) {
            return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
        }

        user.password = newPassword;
        await user.save();

        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    addAddress,
    updateAddress,
    deleteAddress,
    changePassword
};
