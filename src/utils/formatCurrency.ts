export function formatCurrency(amount: number, currency= "COP", locale= "es-CO") {
    const n = typeof amount === "number" ? amount : Number(amount) || 0;
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
}