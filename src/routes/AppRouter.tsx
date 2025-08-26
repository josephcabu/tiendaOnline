import { Routes, Route } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { ProductDetails } from "../features/products/ProductDetails/ProductDetails";
import { CartPanel } from "../features/cart/CartPanel/CartPanel";

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />}/>
            <Route path="/product/:sku" element={<ProductDetails />}/>
            <Route path="/cart" element={<CartPanel />}/>
        </Routes>
    )
}