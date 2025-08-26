export type Price = {
    amount: number;
    currency?: string;
}

export type Highlight = { key: string; value: string };

export type Product = {
    sku: string;
    brand: string;
    displayName: string;
    mediaUrls: string[];
    price: Price;
    highlights?: Highlight[];
}