import { useProducts } from '../../../hooks/useProducts';
import { ProductCard } from '../ProductCard/ProductCard';
import { useSearchParams } from 'react-router-dom';
import { Status } from '../../../ui/Status/Status';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { hydrate } from '../../cart/cartSlice';
import './ProductList.scss';

export function ProductList() {
    const { data, error, loading } = useProducts();
    const [params] = useSearchParams();
    const dispatch = useDispatch();
    const q = (params.get('q') ?? '').toLowerCase();

    useEffect(() => {
        if (data){
            dispatch(hydrate({ catalog: data }));
        }
    }, [data, dispatch]);

    if (loading) return <Status kind="loading" label="Cargando productos" />;
    if (error) return <Status kind="error" message={`Hubo un error al cargar los productos: ${error}`} onRetry={() => location.reload()} />;

    const filtered = data!.filter(p => p.displayName.toLowerCase().includes(q));

    return (
        <section aria-label="Listado de productos" className="product-list">
            <h1 className="product-list__title">Productos disponibles</h1>
            <div className="product-list__grid">
                {filtered.map(p => <ProductCard key={p.sku} product={p} />)}
                {filtered.length === 0 && <p>No hay resultados para "{q}".</p>}
            </div>
        </section>
    );
}