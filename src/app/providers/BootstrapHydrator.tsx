import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { productService } from '../../services/productService';
import { hydrate } from '../../features/cart/cartSlice';

export function BootstrapHydrator() {
    const dispatch = useDispatch();

    useEffect(() => {
    let alive = true;
    productService.list()
        .then((catalog) => { 
            if (alive){
                dispatch(hydrate({ catalog }));
            }
        })
        .catch((err) => { 
            console.error('No se pudo cargar el catálogo para hidratar el carrito:', err); 
        });
    return () => { alive = false; };
    }, [dispatch]);

    return null;
}
