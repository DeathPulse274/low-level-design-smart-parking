const ParkingLot = require('./parkingLot');

async function main() {
    const lot = new ParkingLot();
    await lot.init();

    // Add some spots
    await lot.addParkingSpot(1, 1, 'car');
    await lot.addParkingSpot(1, 2, 'motorcycle');
    await lot.addParkingSpot(2, 1, 'bus');

    // Register vehicles
    const vehicle1 = await lot.registerVehicle('ABC123', 'car');
    const vehicle2 = await lot.registerVehicle('XYZ789', 'motorcycle');

    // Allocate spots
    const { spotId: spot1, transactionId: trans1 } = await lot.allocateSpot(vehicle1);
    console.log(`Vehicle ${vehicle1} allocated spot ${spot1}`);

    const { spotId: spot2, transactionId: trans2 } = await lot.allocateSpot(vehicle2);
    console.log(`Vehicle ${vehicle2} allocated spot ${spot2}`);

    // Check out
    const fee1 = await lot.checkOut(trans1);
    console.log(`Vehicle ${vehicle1} fee: $${fee1.toFixed(2)}`);

    // Show available spots
    const available = await lot.getAvailableSpots();
    console.log('Available spots:', available);
}

main().catch(console.error);