import { ESpotType } from './enum/spotType'

export class ParkingSpot {
    spotType: ESpotType
    isOccupied: boolean
    id: string

    constructor(spotType: ESpotType, id: string) {
        this.spotType = spotType
        this.id = id
    }

    public park(): boolean {
        if(!this.isOccupied) {
            this.isOccupied = true
            return true
        }
        return false
    }

    public unPark(): boolean {
        this.isOccupied = false
        return true
    }

    public getSpotId() {
        return this.id
    }
}