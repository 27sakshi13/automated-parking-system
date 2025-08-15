const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path'); // <-- 1. IMPORT THE 'path' MODULE
const { sequelize, connectDB } = require('./config/database');

// ... (Your model and route imports remain the same)
const Slot = require('./models/Slot');
const User = require('./models/User');
const Booking = require('./models/Booking');
const authRoutes = require('./routes/auth');
const slotRoutes = require('./routes/slots');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');


// ... (Your model associations remain the same)
User.hasMany(Booking, { foreignKey: 'user_id' });
Booking.belongsTo(User, { foreignKey: 'user_id' });
Slot.hasMany(Booking, { foreignKey: 'slot_id' });
Booking.belongsTo(Slot, { foreignKey: 'slot_id' });


const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// --- API Routes ---
// All your API routes must come BEFORE the frontend serving code
app.use('/api/auth', authRoutes);
app.use('/api/slots', slotRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
// ------------------


// --- 2. ADD THIS BLOCK TO SERVE THE REACT APP IN PRODUCTION ---
if (process.env.NODE_ENV === 'production') {
    // This tells Express to serve files from the frontend's 'dist' folder
    app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

    // For any request that doesn't match an API route, send back the main index.html file
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, '..', 'frontend', 'dist', 'index.html'));
    });
}
// -----------------------------------------------------------

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await sequelize.sync({ alter: true });
    console.log("All models were synchronized successfully.");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();