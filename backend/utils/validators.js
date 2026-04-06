const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const isValidPhone = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
};

const isValidPassword = (password) => {
    return password && password.length >= 6;
};

const validateAddress = (address) => {
    const errors = [];
    if (!address) { errors.push('Address is required'); return errors; }
    if (!address.fullName) errors.push('Full name is required');
    if (!address.phone) errors.push('Phone is required');
    if (!address.addressLine1) errors.push('Address line 1 is required');
    if (!address.city) errors.push('City is required');
    if (!address.state) errors.push('State is required');
    if (!address.pincode) errors.push('Pincode is required');
    if (address.phone && !isValidPhone(address.phone)) errors.push('Invalid phone number');
    if (address.pincode && !/^\d{6}$/.test(address.pincode)) errors.push('Invalid pincode');
    return errors;
};

module.exports = { isValidEmail, isValidPhone, isValidPassword, validateAddress };
