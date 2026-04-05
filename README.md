# Smart Parking Lot Backend System

This is a low-level design implementation for a smart parking lot backend system in Node.js using Sequelize for database management.

## Features

- **Parking Spot Allocation**: Automatically assigns available spots based on vehicle size.
- **Check-In/Check-Out**: Records entry and exit times.
- **Fee Calculation**: Calculates fees based on duration and vehicle type.
- **Real-Time Updates**: Updates spot availability in real-time.
- **Concurrency Handling**: Uses database transactions to handle multiple simultaneous operations.

## Installation

1. Install dependencies:
   ```
   npm install
   ```

## Usage

Run the main script:
```
npm start
```

This will simulate adding spots, registering vehicles, allocating spots, checking out, and displaying available spots.

## Running Tests

```
npm test
```

## Database Schema

- **ParkingSpot**: id, floor, spotNumber, size, isOccupied
- **Vehicle**: id, licensePlate, size
- **ParkingTransaction**: id, vehicleId, spotId, entryTime, exitTime, fee

## Algorithm for Spot Allocation

The system finds the first available parking spot that matches or is larger than the vehicle's size, ordered by floor and spot number. Size hierarchy: motorcycle (smallest), car, bus (largest).

## Fee Calculation

Fees are calculated as: rate_per_hour * hours_parked

Rates:
- Motorcycle: $1.00/hour
- Car: $2.00/hour
- Bus: $5.00/hour

## Concurrency

Database transactions ensure that spot allocation and check-out operations are atomic, preventing race conditions.