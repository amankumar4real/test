import { ESpotType } from "../../enum/spotType"
import { ISpotAllotmentStrategy } from "../../interface/spotAllotmentStrategy"
import { ParkingFloor } from "../../parkingFloor"
import { ParkingSpot } from "../../parkingSpot"

export class ClosestAllotment implements ISpotAllotmentStrategy {
    public fetchTheBestSpot(spotType: ESpotType, parkingFloors: ParkingFloor[]): ParkingSpot | null {
        for (const parkingFloor of parkingFloors) {
            for (const parkingSpot of parkingFloor.getSpots()) {
                if(!parkingSpot.isOccupied && parkingSpot.spotType === spotType) {
                    return parkingSpot
                }
            }
        }
        return null
    }
}