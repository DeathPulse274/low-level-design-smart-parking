const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const ParkingSpot = sequelize.define('ParkingSpot', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    floor: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    spotNumber: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    size: {
        type: DataTypes.ENUM('motorcycle', 'car', 'bus'),
        allowNull: false,
    },
    isOccupied: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
});

module.exports = ParkingSpot;