export interface TaxStrategy {
    taxFrom(subtotal: number): number;
}