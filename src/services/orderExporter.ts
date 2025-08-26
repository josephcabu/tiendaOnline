import { ColombiaIva19Strategy } from "../domain/models/pricing/ColombiaIva19Strategy";

export type CartLine = {
    sku: string;
    quantity: number;
    price: number;
    displayName?: string;
}

export function buildOrderJson(items: CartLine[]){
    const fecha = new Date().toISOString();
    const tax = new ColombiaIva19Strategy();
    return items.map(item => {
        const subtotal = +(item.quantity * item.price).toFixed(2);
        const impuestos = +tax.taxFrom(subtotal).toFixed(2);
        return {
            fechaCompra: fecha,
            sku: item.sku,
            cantidad: item.quantity,
            subtotal,
            impuestos,
            valorTotal: +(subtotal + impuestos).toFixed(2),
        }
    });
}

export function buildOrderJsonBlob(items: CartLine[]){
    const payload = buildOrderJson(items);
    return new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
}