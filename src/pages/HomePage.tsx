import { NavBar } from "../ui/NavBar/NavBar";
import { ProductList } from "../features/products/ProductList/ProductList";

export function HomePage() {
    return (
        <>
            <NavBar/>
            <main className="container">
                <h1 className="visually-hidden">Catálogo de productos</h1>
                <ProductList/>
            </main>
        </>
    );
}