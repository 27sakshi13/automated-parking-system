// backend/routes/payments.js
const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/Booking');

const router = express.Router();

const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/payments/create-order
router.post('/create-order', async (req, res) => {
    const { amount_cents, bookingId } = req.body;
    const options = {
        amount: amount_cents, // amount in the smallest currency unit
        currency: "INR",
        receipt: `receipt_booking_${bookingId}`
    };

    try {
        const order = await instance.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error("Razorpay order creation error:", error);
        res.status(500).send("Error creating Razorpay order");
    }
});

// POST /api/payments/verify
router.post('/verify', async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        // Payment is authentic
        // Find the booking and update its status
        await Booking.update({ payment_status: 'paid' }, { where: { id: bookingId } });
        console.log(`Booking ${bookingId} payment verified and updated.`);
        res.json({ status: 'success' });
    } else {
        res.status(400).json({ status: 'failure' });
    }
});


module.exports = router;