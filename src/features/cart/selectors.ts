import type { RootState } from "../../app/store";
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = (state: RootState) => state.cart.items.reduce((acc, item) => acc + item.quantity, 0);
export const selectCartSubtotal = (state: RootState) => state.cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);