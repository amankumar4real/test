import { IFeeStrategy } from "../../interface/feeStrategy";

export class FlatFeeStrategy implements IFeeStrategy {
    
    public calculateFee(arrivalTime: number): Number {
        return 5
    }

}