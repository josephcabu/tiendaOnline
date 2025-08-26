import { get } from "./httpClient";
import { productAdapter } from "../adapters/productAdapter";
import type { Product } from "../domain/models/Product";

const PATH = import.meta.env.VITE_API_PRODUCTS_PATH as string;

export interface RawCategoryApi {
    [key: string]: any;
}

export const productService = {
    async list(): Promise<Product[]>{
        const raw = await get <RawCategoryApi | RawCategoryApi[] >(PATH);
        return productAdapter(raw);
    }
};