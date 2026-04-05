const { DataTypes } = require('sequelize');
const sequelize = require('./index');
const Vehicle = require('./vehicle');
const ParkingSpot = require('./parkingSpot');

const ParkingTransaction = sequelize.define('ParkingTransaction', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    vehicleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Vehicle,
            key: 'id',
        },
    },
    spotId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: ParkingSpot,
            key: 'id',
        },
    },
    entryTime: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    exitTime: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    fee: {
        type: DataTypes.FLOAT,
        allowNull: true,
    },
});

ParkingTransaction.belongsTo(Vehicle, { foreignKey: 'vehicleId' });
ParkingTransaction.belongsTo(ParkingSpot, { foreignKey: 'spotId' });

module.exports = ParkingTransaction;