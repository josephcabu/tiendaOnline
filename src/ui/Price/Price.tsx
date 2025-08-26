import { formatCurrency } from '../../utils/formatCurrency';
import "./Price.scss";

export function Price({ amount, currency = 'COP'}:{amount: number; currency?: string;}) {
    const text = formatCurrency(amount, currency);
    return <p className="price" aria-label={`Precio ${text}`}>{text}</p>;
}