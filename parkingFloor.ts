import { ParkingSpot } from "./parkingSpot"

export class ParkingFloor {
    private floor: number
    private parkingSpots: ParkingSpot[]

    constructor(floorNumber: number) {
        this.floor = floorNumber
        this.parkingSpots = []
    }

    public addParkingSpots(parkingSpots: ParkingSpot[]): ParkingFloor {
        this.parkingSpots = [...this.parkingSpots, ...parkingSpots]
        return this
    }

    public getFloor(): number {
        return this.floor
    }

    public getSpots() {
        return this.parkingSpots
    }
}