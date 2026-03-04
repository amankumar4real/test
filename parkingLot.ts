import { ESpotType } from "./enum/spotType";
import { EVehicleType } from "./enum/vehicleType";
import { IFeeStrategy } from "./interface/feeStrategy";
import { ISpotAllotmentStrategy } from "./interface/spotAllotmentStrategy";
import { vehicleToSpotTypeMapper } from "./mapper/vehicleMapper";
import { ParkingFloor } from "./parkingFloor";
import { ParkingSpot } from "./parkingSpot";
import { Ticket } from "./ticket";

export class ParkingLot {
    private parkingFloors: ParkingFloor[] = []
    private tickets: Ticket[] = []
    private priceStrategy: IFeeStrategy
    private spotAllotmentStrategy: ISpotAllotmentStrategy
    private static instance: ParkingLot

    constructor() {
        if (ParkingLot.instance) return ParkingLot.instance
        ParkingLot.instance = this
    }

    public static getInstance() {
        if (!ParkingLot.instance) this.instance = new ParkingLot()
        return this.instance
    }

    public addNewFloor(parkingFloor: ParkingFloor) {
        this.parkingFloors = [...this.parkingFloors, parkingFloor]
        return true
    }

    public setPriceStrategy(priceStrategy: IFeeStrategy) {
        this.priceStrategy = priceStrategy
    }

    public setSpotAllotmentStrategy(spotAllotmentStrategy: ISpotAllotmentStrategy) {
        this.spotAllotmentStrategy = spotAllotmentStrategy
    }

    public park(vehicleType: EVehicleType): string | null {
        try {
            // lock
            if (!vehicleType) throw this.throwError("Vehicle type not correct.")
            const spotType: ESpotType = vehicleToSpotTypeMapper[vehicleType]
            if(!spotType) throw this.throwError("spotType undefined for this vehicle.")
            const spot : ParkingSpot | null = this.spotAllotmentStrategy.fetchTheBestSpot(spotType, this.parkingFloors)
            if(!spot) throw this.throwError("Spot not available")
            console.log("Spot picked", spot.id)
            spot.park()
            const ticketId: string = `${Date.now() + Math.random().toString().split(".")[1]}`
            const ticket: Ticket = new Ticket(Date.now(), spot.getSpotId(), ticketId)
            this.tickets.push(ticket)
            console.log("Ticket created", ticket.getTicketId())
            return ticketId
        } catch(err) {  
            console.log(err.message, "error")
            return null
        } finally {
            // release lock
        }
    }

    // public unPark(ticketId: string): boolean | null {
    //     try {
    //         if(!ticketId) throw this.throwError("ticket id not correct")
    //         let ticket: Ticket | null = null
    //         this.tickets?.forEach((ticket: Ticket) => {
    //             if (ticket.getTicketId() === ticketId) ticket = ticket
    //         })
    //         if(!ticket) throw this.throwError("ticket not found")
    //         const spot = null
    //         return true
    //     } catch(error) {
    //         return null
    //     }
    // }

    private throwError(message: string) {
        return new Error(message)
    }
}