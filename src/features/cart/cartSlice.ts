import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../domain/models/Product";
import { storageFacade } from "../../services/storageFacade";

export type CartItem = {
    sku: string;
    brand: string;
    displayName: string;
    price: number;
    mediaUrl?: string;
    quantity: number;
}

export type CartState = {
    items: CartItem[];
}

const initialState: CartState = {
    items: storageFacade.load().map(x => ({
        sku: x.sku, 
        brand: "",
        displayName: "", 
        price: 0, 
        quantity: x.quantity 
    }))
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        hydrate(state, action: PayloadAction<{ catalog: Product[] }>) {
            // Completa displayName/price/media desde catálogo (si faltan)
            const map = new Map(action.payload.catalog.map(p => [p.sku, p]));
            state.items.forEach(item => {
                const p = map.get(item.sku);
                if (p) {
                    item.brand = p.brand;
                    item.displayName = p.displayName;
                    item.price = p.price.amount;
                    item.mediaUrl = p.mediaUrls?.[0];
                }
            });
        },
        addItem(state, action: PayloadAction<{ product: Product; quantity?: number }>) {
            const { product, quantity = 1 } = action.payload;
            const found = state.items.find(i => i.sku === product.sku);
            if (found) {
                found.quantity += quantity;
            } else {
                state.items.push({
                    sku: product.sku,
                    brand: product.brand,
                    displayName: product.displayName,
                    price: product.price.amount,
                    mediaUrl: product.mediaUrls?.[0],
                    quantity
                });
            }
            storageFacade.save(state.items.map(i => ({ sku: String(i.sku), quantity: i.quantity })));
        },
        removeItem(state, action: PayloadAction<{ sku: string; }>) {
            state.items = state.items.filter(i => i.sku !== action.payload.sku);
            storageFacade.save(state.items.map(i => ({ sku: i.sku, quantity: i.quantity })));
        },
        setQuantity(state, action: PayloadAction<{ sku: string; quantity: number; }>) {
            const it = state.items.find(i => i.sku === action.payload.sku);
            if (it) {
                it.quantity = Math.max(1, action.payload.quantity);
                storageFacade.save(state.items.map(i => ({ sku: i.sku, quantity: i.quantity })));
            }
        },
        clear(state) {
            state.items = [];
            storageFacade.save([]);
        }
    }
});

export const { hydrate, addItem, removeItem, setQuantity, clear } = cartSlice.actions;
export default cartSlice.reducer;