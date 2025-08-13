const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.TEXT
    },
    email: {
        type: DataTypes.TEXT,
        unique: true,
        allowNull: false
    },
    password_hash: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    phone: {
        type: DataTypes.TEXT
    },
    role: {
        type: DataTypes.STRING,
        defaultValue: 'user' // Can be 'user' or 'admin'
    }
}, { 
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false // We don't have an updatedAt column in our spec
});

module.exports = User;