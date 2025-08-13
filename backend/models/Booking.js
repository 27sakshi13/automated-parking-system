const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Booking = sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    start_time: { type: DataTypes.DATE, allowNull: false },
    end_time: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.STRING(16), defaultValue: 'pending' },
    amount_cents: { type: DataTypes.INTEGER },
    payment_status: { type: DataTypes.STRING(16), defaultValue: 'unpaid' }
}, { tableName: 'bookings', createdAt: 'created_at', updatedAt: false });

module.exports = Booking;