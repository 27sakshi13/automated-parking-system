const express = require('express');
const User = require('../models/User');
const Booking = require('../models/Booking'); // <-- This line was corrected
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/admin/users - Get all users
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['password_hash'] } });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// GET /api/admin/bookings - Get all bookings
router.get('/bookings', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const bookings = await Booking.findAll({ 
            include: [{ model: User, attributes: ['name', 'email'] }] 
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;