const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Vehicle = sequelize.define('Vehicle', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    licensePlate: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    size: {
        type: DataTypes.ENUM('motorcycle', 'car', 'bus'),
        allowNull: false,
    },
});

module.exports = Vehicle;