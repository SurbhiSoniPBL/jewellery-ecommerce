const Razorpay = require('razorpay');

const razorpayInstance = new Razorpay({
    key_id: process.env.rzp_test_SaD3ysY4LRdNkj,
    key_secret: process.env.XeroY2NwIJdm8LBwiJFwyqjU
});

module.exports = razorpayInstance;
