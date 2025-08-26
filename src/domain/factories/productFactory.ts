import type { Product, Price, Highlight } from "../models/Product";

export function productFactory(params:{
    sku: string;
    brand: string;
    displayName: string;
    mediaUrls: string[];
    price: Price;
    highlights?: Highlight[];
}): Product{
    const {sku, brand, displayName, mediaUrls, price, highlights} = params;
    if(!sku || !brand || !displayName || !mediaUrls?.length || price.amount === null){
        throw new Error("Invalid product payload");
    }
    return {
        sku,
        brand,
        displayName,
        mediaUrls,
        price,
        highlights,
    }
}