import { ESpotType } from "../enum/spotType"
import { ParkingFloor } from "../parkingFloor"
import { ParkingSpot } from "../parkingSpot"

export interface ISpotAllotmentStrategy {
    fetchTheBestSpot(SpotType: ESpotType, parkingFloors: ParkingFloor[]): ParkingSpot | null
}