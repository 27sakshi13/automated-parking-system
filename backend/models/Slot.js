const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Slot = sequelize.define('Slot', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    number: {
        type: DataTypes.STRING(16),
        allowNull: false
    },
    level: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING(16),
        defaultValue: 'available'
    },
    sensor_id: {
        type: DataTypes.STRING(64)
    },
    base_price_cents: {
        type: DataTypes.INTEGER
    },
    location: {
        type: DataTypes.GEOGRAPHY('POINT', 4326)
    }
}, { 
    tableName: 'slots', 
    timestamps: false 
});

module.exports = Slot;