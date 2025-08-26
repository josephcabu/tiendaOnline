import { useEffect, useState } from "react";
import { productService } from "../services/productService";
import type { Product } from "../domain/models/Product";

export function useProducts(){
    const [data, setData] = useState<Product[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        productService.list()
            .then(products => {
                if(isMounted){
                    setData(products);
                    setError(null);
                }
            })
            .catch(err => {
                if(isMounted){
                    setError(err.message);
                    setData(null);
                }
            })
            .finally(() => {
                if(isMounted){
                    setLoading(false);
                }
            });
    }, []);

    return { data, error, loading };
}