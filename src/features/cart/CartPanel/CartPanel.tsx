import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartSubtotal } from '../selectors';
import { removeItem, setQuantity, clear } from '../cartSlice';
import { ColombiaIva19Strategy } from '../../../domain/models/pricing/ColombiaIva19Strategy';
import { buildOrderJsonBlob } from '../../../services/orderExporter';
import { NavBar } from '../../../ui/NavBar/NavBar';
import './CartPanel.scss';

export function CartPanel() {
    const items = useSelector(selectCartItems);
    const subtotal = useSelector(selectCartSubtotal);
    const tax = new ColombiaIva19Strategy().taxFrom(subtotal);
    const total = Math.round((subtotal + tax) * 100) / 100;
    const dispatch = useDispatch();

    function downloadJSON() {
        const blob = buildOrderJsonBlob(items.map(i => ({
            sku: i.sku, quantity: i.quantity, price: i.price, brand: i.brand, displayName: i.displayName, mediaUrl: i.mediaUrl
        })));
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `compra-${Date.now()}.json`; a.click();
        URL.revokeObjectURL(url);
    }

    return (
        <>
            <NavBar />
            <main className="container cart-panel" aria-label="Carrito de compras">
                <h1 className="cart-panel__title">Carrito</h1>
                {items.length === 0 ? (
                    <p>Tu carrito está vacío.</p>
                ) : (
                    <>
                        <ul className="cart-panel__list" role="list">
                            {items.map(i => (
                                <li key={i.sku} className="cart-panel__row">
                                    {i.mediaUrl && <img className="cart-panel__img" src={i.mediaUrl} alt="" />}
                                    <div className="cart-panel__grow">
                                        <h3>{i.displayName || i.sku}</h3>
                                        <p>$ {i.price.toLocaleString()}</p>
                                        <label>
                                            <span className="visually-hidden">Cantidad</span>
                                            <input
                                                type="number" min={1} value={i.quantity}
                                                onChange={e => dispatch(setQuantity({ sku: i.sku, quantity: Number(e.target.value) }))}
                                            />
                                        </label>
                                    </div>
                                    <button aria-label={`Eliminar ${i.displayName}`} onClick={() => dispatch(removeItem({ sku: i.sku }))}>✖</button>
                                </li>
                            ))}
                        </ul>
                        <div className="cart-panel__bottom">
                            <div className="cart-panel__bottom__totals">
                                <p>Subtotal: $ {subtotal.toLocaleString()}</p>
                                <p>IVA (19%): $ {tax.toLocaleString()}</p>
                                <p><strong>Total: $ {total.toLocaleString()}</strong></p>
                            </div>
                            <div className="cart-panel__bottom__actions">
                                <button onClick={() => dispatch(clear())}>Vaciar carrito</button>
                                <button onClick={downloadJSON}>Descargar JSON</button>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </>
    );
}