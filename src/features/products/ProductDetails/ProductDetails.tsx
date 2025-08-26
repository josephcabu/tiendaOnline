import { useParams } from 'react-router-dom';
import { useProducts } from '../../../hooks/useProducts';
import { ProductCarousel } from '../ProductCarousel/ProductCarousel';
import { NavBar } from '../../../ui/NavBar/NavBar';
import { addItem } from '../../cart/cartSlice';
import { useDispatch } from 'react-redux';
import { QuantitySelector } from '../../../ui/QuantitySelector/QuantitySelector';
import { useState } from 'react';
import { Price } from '../../../ui/Price/Price';
import { Status } from '../../../ui/Status/Status';
import { ProductHighlights } from '../ProductHighlights/ProductHighlights';
import "./ProductDetails.scss"

export function ProductDetails() {
    const { sku = "" } = useParams();
    const { data, error, loading } = useProducts();
    const product = data?.find(p => p.sku === sku);
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);

    if (loading) return <Status kind="loading" label="Cargando producto" />;
    if (error) return <Status kind="error" message={`Error: ${error}`} onRetry={() => location.reload()} />;
    if (!product) return <p>Producto no encontrado</p>;

    return (
        <>
            <NavBar />
            <main className="product-details container">
                <h1 className="product-details__title">{product.displayName}</h1>
                <div className="product-details__inner">
                    <div className="product-details__media">
                        <ProductCarousel images={product.mediaUrls} />
                    </div>
                    <div className="product-details__info">
                        <Price amount={product.price.amount} currency={product.price.currency} />
                        <div className="product-details__buttons">
                            <QuantitySelector value={quantity} onChange={setQuantity} />
                            <button
                                className="product-details__buttons__add"
                                onClick={() => 
                                dispatch(addItem({ product, quantity: quantity }))}
                            >
                                Agregar al carrito
                            </button>
                        </div>
                        <ProductHighlights highlights={product.highlights} />
                    </div>
                </div>
            </main>
        </>
    );
}