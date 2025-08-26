import type { TaxStrategy } from "./TaxStrategy";

export class ColombiaIva19Strategy implements TaxStrategy {
    taxFrom(subtotal: number): number {
        return Math.round(subtotal * 0.19*100)/100;
    }
}