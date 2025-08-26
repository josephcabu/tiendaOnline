import { productFactory } from "../domain/factories/productFactory";
import type { Product } from "../domain/models/Product";

export function productAdapter(raw: any): Product[]{
    const list: any[] =
        Array.isArray(raw?.data?.results) ? raw.data.results :
            Array.isArray(raw) ? raw :
                Array.isArray(raw?.items) ? raw.items :
                    Array.isArray(raw?.data) ? raw.data :
                        Array.isArray(raw?.categories) ? raw.categories.flatMap((c: any) => c.products || []) :
                            [];

    return list.map((p: any) => {
        //Nombres posibles segun el enunciado
        const  brand = p.brand || p.mark || p.trademark || "Producto";
        const  displayName = p.displayName || p.name || p.title || "Producto";
        const sku = String(p.skuId || p.id || p.code || displayName);

        const mediaUrls: string[] = Array.isArray(p.mediaUrls) && p.mediaUrls.length
            ? p.mediaUrls
            : p.images?.map(( i:any) => i.url) ?? (p.image ? [p.image] : []);

        const firstPrice = Array.isArray(p.prices) && p.prices.length ? p.prices[0] : undefined;

        const amount =
            typeof firstPrice?.priceWithoutFormatting === "number"
                ? firstPrice.priceWithoutFormatting
                : typeof firstPrice?.price === "string"
                ? Number(firstPrice.price.replace(/[.]/g, "").replace(",", ".")) || 0
                : typeof p.price === "number"
                    ? p.price
                    : typeof p.price?.amount === "number"
                        ? p.price.amount
                        : 0;
        
        const highlights = Array.isArray(p.highlights)
        ? p.highlights
            .filter((h: any) => (h?.key ?? h?.name ?? h?.title) && (h?.value ?? h?.val))
            .map((h: any) => ({
                key: String(h.key ?? h.name ?? h.title),
                value: String(h.value ?? h.val),
            }))
        : undefined;
        
        return productFactory({
            sku,
            brand,
            displayName,
            mediaUrls: mediaUrls.length ? mediaUrls : ["https://placehold.co/600x400?text=No+Image"],
            price: {
                amount,
                currency: "COP",
            },
            highlights,
        });
    });
}