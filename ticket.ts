import { EVehicleType } from "./enum/vehicleType"

export class Ticket {
    private id: string
    private arrivalTimeInMs: number
    private spotId: string

    constructor(arrivalTimeInMs: number, spotId: string, id: string) {
        this.id = id
        this.arrivalTimeInMs = arrivalTimeInMs
        this.spotId = spotId
    }

    public getTicketId(): string {
        return this.id
    }

    public getSpotId(): string {
        return this.spotId
    }

    public getArrivalTime(): number {
        return this.arrivalTimeInMs
    }

}