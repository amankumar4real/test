export interface IFeeStrategy {
    calculateFee(arrivalTime: number): Number
}
