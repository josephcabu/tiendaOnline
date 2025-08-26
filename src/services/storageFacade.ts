const KEY = "cart.v1";

export type PersistedCart = { sku: string; quantity: number }[];

export const storageFacade = {
    save(items : PersistedCart) {
        try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
    },
    load(): PersistedCart {
        try {
            const raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {return [];}
    }
};