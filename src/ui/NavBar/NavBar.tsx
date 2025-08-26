import { useSelector } from "react-redux";
import { selectCartCount } from "../../features/cart/selectors";
import { Link } from "react-router-dom";
import "./NavBar.scss";
import { SearchBar } from "../../features/search/SearchBar/SearchBar";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

export function NavBar() {
    const count = useSelector(selectCartCount);

    return (
        <nav className="navbar" aria-label="Barra de navegación principal">
            <div className="navbar__inner container">
                <Link to="/" className="navbar__brand" aria-label="Ir a inicio">Ir al inicio</Link>
                <SearchBar />
                <div className="navbar__actions">
                    <ThemeToggle />
                    <Link className="cart-link" to="/cart" aria-label={`Ver carrito, ${count} artículos`}>
                        <span className="cart-link__icon">🛒</span>
                        {count > 0 && <span className="cart-link__notification">{count}</span>}
                    </Link>
                </div>
            </div>
        </nav>
    )
}