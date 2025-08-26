import { Link } from 'react-router-dom';
import type { Product } from '../../../domain/models/Product';
import { QuantitySelector } from '../../../ui/QuantitySelector/QuantitySelector';
import { Price } from '../../../ui/Price/Price';
import { useDispatch } from 'react-redux';
import { addItem } from '../../cart/cartSlice';
import { useState } from 'react';
import './ProductCard.scss';

export function ProductCard({ product }: { product: Product }) {
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);

    const onAdd = () => {
        dispatch(addItem({ product, quantity }));
    };

    return (
        <article className="product-card" aria-label={`Producto ${product.displayName}`}>
            <Link to={`/product/${encodeURIComponent(product.sku)}`} aria-label={`Ver detalle de ${product.displayName}`}>
                <img className="product-card__img" src={product.mediaUrls[0]} alt={`Imagen de ${product.displayName}`} loading="lazy"/>
            </Link>
            <div className="product-card__body">
                <h2 className="product-card__title">{product.brand}</h2>
                <h3 className="product-card__description">{product.displayName}</h3>
                <div className="product-card__price">
                    <Price amount={product.price.amount} currency={product.price.currency}/>
                </div>
                <div className="product-card__actions">
                    <QuantitySelector value={quantity} onChange={setQuantity} min={1}/>
                    <button className="product-card__actions__button" onClick={onAdd} aria-label={`Agregar ${quantity} unidades de ${product.displayName} al carrito`}>Agregar 🛒</button>
                </div>
            </div>
        </article>
    );
}