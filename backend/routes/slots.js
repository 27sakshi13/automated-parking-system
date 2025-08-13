const express = require('express');
const { Op, fn, col, literal } = require('sequelize'); // Import Sequelize operators
const Slot = require('../models/Slot');
const Booking = require('../models/Booking');

const router = express.Router();

// GET /api/slots - Get all parking slots
router.get('/', async (req, res) => {
    try {
        const slots = await Slot.findAll({ order: [['level', 'ASC'], ['number', 'ASC']] });
        res.json(slots);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// POST /api/slots/seed - Seed the database with 500 slots with locations
router.post('/seed', async (req, res) => {
    try {
        await Booking.destroy({ where: {} });
        await Slot.destroy({ where: {} });
        
        const slotsToCreate = [];
        const centerLat = 28.6139; // Center of Delhi
        const centerLon = 77.2090;

        for (let i = 0; i < 500; i++) {
            const lat = centerLat + (Math.random() - 0.5) * 0.1;
            const lon = centerLon + (Math.random() - 0.5) * 0.1;

            slotsToCreate.push({ 
                number: `${Math.floor(i / 25) + 1}-${(i % 25) + 1}`, 
                level: Math.floor(i / 25) + 1,
                base_price_cents: 300 + Math.floor(Math.random() * 200),
                location: { type: 'Point', coordinates: [lon, lat] } // [longitude, latitude]
            });
        }

        await Slot.bulkCreate(slotsToCreate);
        res.status(201).json({ message: `${slotsToCreate.length} slots created successfully.` });
    } catch (error) {
        console.error("Seeding error:", error);
        res.status(500).json({ message: 'Server error during seeding', error: error.message });
    }
});

// GET /api/slots/nearby - Perform a real geospatial search
router.get('/nearby', async (req, res) => {
    try {
        const { lat, lon } = req.query;
        // --- THIS IS THE CHANGE ---
        const radius_meters = 90000; // 90 kilometers

        if (!lat || !lon) {
            return res.status(400).json({ message: 'Latitude and longitude are required.' });
        }

        const location = literal(`ST_GeomFromText('POINT(${lon} ${lat})', 4326)`);
        
        const availableSlots = await Slot.findAll({
            where: {
                status: 'available',
                [Op.and]: fn(
                    'ST_DWithin',
                    col('location'),
                    location,
                    radius_meters
                )
            }
        });

        const slotsWithPrice = availableSlots.map(slot => ({
            id: slot.id,
            number: slot.number,
            level: slot.level,
            status: slot.status,
            price: slot.base_price_cents,
            location: slot.location,
        }));
        
        res.json(slotsWithPrice);
    } catch (error) {
        console.error("Nearby search error:", error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;