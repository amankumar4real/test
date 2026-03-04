import { ESpotType } from "./enum/spotType";
import { EVehicleType } from "./enum/vehicleType";
import { ParkingFloor } from "./parkingFloor";
import { ParkingLot } from "./parkingLot";
import { ParkingSpot } from "./parkingSpot";
import { FlatFeeStrategy } from "./strategy/feeStrategy/flatFeeStrategy";
import { ClosestAllotment } from "./strategy/spotAllotmentStrategy/closestAllotmentStrategy";


const ParkingFloorOne: ParkingFloor = new ParkingFloor(1).addParkingSpots(
    [
        new ParkingSpot(ESpotType.SMALL, "1"), 
        new ParkingSpot(ESpotType.MEDIUM, "2"),
        new ParkingSpot(ESpotType.MEDIUM, "3"),
        new ParkingSpot(ESpotType.LARGE, "4")
    ])

const ParkingFloorTwo: ParkingFloor = new ParkingFloor(2).addParkingSpots(
    [
        new ParkingSpot(ESpotType.SMALL, "11"), 
        new ParkingSpot(ESpotType.MEDIUM, "12"),
        new ParkingSpot(ESpotType.MEDIUM, "13"),
        new ParkingSpot(ESpotType.LARGE, "14")
    ])

ParkingLot.getInstance().setSpotAllotmentStrategy(new ClosestAllotment())

ParkingLot.getInstance().setPriceStrategy(new FlatFeeStrategy())

ParkingLot.getInstance().addNewFloor(ParkingFloorOne)

ParkingLot.getInstance().addNewFloor(ParkingFloorTwo)

ParkingLot.getInstance().park(EVehicleType.BIKE)
ParkingLot.getInstance().park(EVehicleType.BIKE)
ParkingLot.getInstance().park(EVehicleType.BIKE)
ParkingLot.getInstance().park(EVehicleType.BIKE)
ParkingLot.getInstance().park(EVehicleType.BIKE)

ParkingLot.getInstance().park(EVehicleType.CAR)
ParkingLot.getInstance().park(EVehicleType.CAR)
ParkingLot.getInstance().park(EVehicleType.CAR)
ParkingLot.getInstance().park(EVehicleType.CAR)

ParkingLot.getInstance().park(EVehicleType.TRUCK)
ParkingLot.getInstance().park(EVehicleType.TRUCK)
ParkingLot.getInstance().park(EVehicleType.TRUCK)
ParkingLot.getInstance().park(EVehicleType.TRUCK)
ParkingLot.getInstance().park(EVehicleType.TRUCK)

ParkingLot.getInstance().park(EVehicleType.BUS)
ParkingLot.getInstance().park(EVehicleType.BUS)
ParkingLot.getInstance().park(EVehicleType.BUS)
ParkingLot.getInstance().park(EVehicleType.BUS)
