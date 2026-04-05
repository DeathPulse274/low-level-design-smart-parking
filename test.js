const ParkingLot = require('./parkingLot');
const fs = require('fs');

describe('ParkingLot', () => {
    let lot;

    beforeEach(async () => {
        lot = new ParkingLot();
        await lot.init();
    });

    afterEach(() => {
        if (fs.existsSync('smart_parking.db')) {
            fs.unlinkSync('smart_parking.db');
        }
    });

    test('should allocate spot', async () => {
        await lot.addParkingSpot(1, 1, 'car');
        const vehicleId = await lot.registerVehicle('TEST123', 'car');
        const { spotId } = await lot.allocateSpot(vehicleId);
        expect(spotId).toBe(1);
    });

    test('should check out', async () => {
        await lot.addParkingSpot(1, 1, 'car');
        const vehicleId = await lot.registerVehicle('TEST123', 'car');
        const { transactionId } = await lot.allocateSpot(vehicleId);
        const fee = await lot.checkOut(transactionId);
        expect(fee).toBeGreaterThan(0);
    });

    test('should handle concurrency with transactions', async () => {
        await lot.addParkingSpot(1, 1, 'car');
        await lot.addParkingSpot(1, 2, 'car');
        const vehicleId1 = await lot.registerVehicle('TEST1', 'car');
        const vehicleId2 = await lot.registerVehicle('TEST2', 'car');

        const promises = [
            lot.allocateSpot(vehicleId1),
            lot.allocateSpot(vehicleId2),
        ];

        const results = await Promise.all(promises);
        expect(results.length).toBe(2);
        const spotIds = results.map(r => r.spotId);
        expect(new Set(spotIds).size).toBe(2); // Both get different spots
    });
});