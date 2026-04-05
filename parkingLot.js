const sequelize = require('./models/index');
const ParkingSpot = require('./models/parkingSpot');
const Vehicle = require('./models/vehicle');
const ParkingTransaction = require('./models/parkingTransaction');

class ParkingLot {
    constructor() {
        this.sequelize = sequelize;
    }

    async init() {
        await this.sequelize.sync();
    }

    async addParkingSpot(floor, spotNumber, size) {
        const spot = await ParkingSpot.create({ floor, spotNumber, size });
        return spot.id;
    }

    async registerVehicle(licensePlate, size) {
        const vehicle = await Vehicle.create({ licensePlate, size });
        return vehicle.id;
    }

    async allocateSpot(vehicleId) {
        const transaction = await this.sequelize.transaction();
        try {
            const vehicle = await Vehicle.findByPk(vehicleId, { transaction });
            if (!vehicle) {
                throw new Error('Vehicle not found');
            }

            // Size hierarchy: motorcycle=1, car=2, bus=3
            const sizeOrder = { motorcycle: 1, car: 2, bus: 3 };
            const vehicleSizeOrder = sizeOrder[vehicle.size];

            // Algorithm: Find first available spot of matching or larger size
            const spots = await ParkingSpot.findAll({
                where: {
                    isOccupied: false,
                },
                order: [['floor'], ['spotNumber']],
                transaction,
            });

            const suitableSpots = spots.filter(spot => sizeOrder[spot.size] >= vehicleSizeOrder);

            if (suitableSpots.length === 0) {
                throw new Error('No available spots');
            }

            const spot = suitableSpots[0];
            await spot.update({ isOccupied: true }, { transaction });

            const parkingTransaction = await ParkingTransaction.create({
                vehicleId,
                spotId: spot.id,
            }, { transaction });

            await transaction.commit();
            return { spotId: spot.id, transactionId: parkingTransaction.id };
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async checkOut(transactionId) {
        const transaction = await this.sequelize.transaction();
        try {
            const parkingTransaction = await ParkingTransaction.findByPk(transactionId, {
                include: [Vehicle, ParkingSpot],
                transaction,
            });
            if (!parkingTransaction) {
                throw new Error('Transaction not found');
            }
            if (parkingTransaction.exitTime) {
                throw new Error('Already checked out');
            }

            const exitTime = new Date();
            const durationMs = exitTime - parkingTransaction.entryTime;
            const durationHours = durationMs / (1000 * 60 * 60);
            const fee = this.calculateFee(parkingTransaction.Vehicle.size, durationHours);

            await parkingTransaction.update({ exitTime, fee }, { transaction });
            await parkingTransaction.ParkingSpot.update({ isOccupied: false }, { transaction });

            await transaction.commit();
            return fee;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    calculateFee(vehicleSize, hours) {
        const rates = {
            motorcycle: 1.0,
            car: 2.0,
            bus: 5.0,
        };
        return rates[vehicleSize] * hours;
    }

    async getAvailableSpots() {
        const spots = await ParkingSpot.findAll({ where: { isOccupied: false } });
        return spots.map(s => ({ floor: s.floor, spotNumber: s.spotNumber, size: s.size }));
    }
}

module.exports = ParkingLot;