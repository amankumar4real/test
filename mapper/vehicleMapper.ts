import { ESpotType } from '../enum/spotType'
import { EVehicleType } from '../enum/vehicleType'

export const vehicleToSpotTypeMapper = {
    [EVehicleType.BIKE]: ESpotType.SMALL,
    [EVehicleType.CAR]: ESpotType.MEDIUM,
    [EVehicleType.TRUCK]: ESpotType.LARGE,
    [EVehicleType.BUS]: ESpotType.LARGE 
}
