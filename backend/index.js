const Vehicle = require('./models/Vehicle');
const vehicleRoutes = require('./routes/vehicles');
const adminRoutes = require('./routes/admin');

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize, connectDB } = require('./config/database');

// --- Import Models ---
const Slot = require('./models/Slot');
const User = require('./models/User');
const Booking = require('./models/Booking');

// --- Import Routes ---
const authRoutes = require('./routes/auth');
const slotRoutes = require('./routes/slots');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');
const userRoutes = require('./routes/users');

// --- Define Model Associations ---
User.hasMany(Vehicle, { foreignKey: 'user_id' });
Vehicle.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Booking, { foreignKey: 'user_id' });
Booking.belongsTo(User, { foreignKey: 'user_id' });

Slot.hasMany(Booking, { foreignKey: 'slot_id' });
Booking.belongsTo(Slot, { foreignKey: 'slot_id' });
// -----------------------------

const app = express();
connectDB();

// --- Middleware ---
app.use(cors());
app.use(express.json());
// ------------------

// --- API Routes ---
app.use('/api/vehicles', vehicleRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/slots', slotRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
// ------------------

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await sequelize.sync({ alter: true });
    console.log("All models were synchronized successfully.");

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();