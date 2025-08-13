// backend/routes/bookings.js

const express = require('express');
const path = require('path');
const { exec } = require('child_process');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const User = require('../models/User');

const router = express.Router();

// POST /api/bookings
router.post('/', async (req, res) => {
    try {
        const { slotId, userId, startTime, endTime } = req.body;
        const user = await User.findByPk(userId);
        const slot = await Slot.findByPk(slotId);

        if (!user) { return res.status(404).json({ message: 'User not found.' }); }
        if (!slot) { return res.status(404).json({ message: 'Slot not found.' }); }
        if (slot.status !== 'available') {
            return res.status(400).json({ message: 'Slot is not available for booking.' });
        }

        const newBooking = await Booking.create({
            slot_id: slotId,
            user_id: userId,
            start_time: startTime,
            end_time: endTime,
            status: 'pending',
            payment_status: 'unpaid'
        });

        slot.status = 'reserved';
        await slot.save();

        // --- THIS IS THE NEW PART ---
        // Trigger the Python RPA script to send a confirmation email
        const scriptPath = path.join(__dirname, '..', '..', 'rpa-scripts', 'send_confirmation.py');
        const command = `python "${scriptPath}" "${user.email}" "${user.name}" "${slot.number}" "${newBooking.start_time}"`;

        exec(command, (error, stdout, stderr) => {
            if (error) { console.error(`RPA script execution error: ${error.message}`); return; }
            if (stderr) { console.error(`RPA script stderr: ${stderr}`); return; }
            console.log(`RPA script stdout: ${stdout}`);
        });
        // --------------------------

        res.status(201).json({ message: 'Booking created successfully and slot reserved.', booking: newBooking });
    } catch (error) {
        console.error("Booking route error:", error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;