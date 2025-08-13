// backend/routes/vehicles.js
const express = require('express');
const Vehicle = require('../models/Vehicle');
const { authMiddleware } = require('../middleware/auth'); // We'll create this next

const router = express.Router();

// GET /api/vehicles - Get all of the current user's vehicles
router.get('/', authMiddleware, async (req, res) => {
    try {
        const vehicles = await Vehicle.findAll({ where: { user_id: req.user.id } });
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/vehicles - Add a new vehicle for the current user
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { registration_number, nickname } = req.body;
        const newVehicle = await Vehicle.create({
            registration_number,
            nickname,
            user_id: req.user.id
        });
        res.status(201).json(newVehicle);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;