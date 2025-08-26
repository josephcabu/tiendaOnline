import { useId } from 'react';
import type { Highlight } from '../../../domain/models/Product';
import './ProductHighlights.scss';

type ProductHighLightsProps = {
    highlights?: Highlight[] | null;
    title?: string;
};

export function ProductHighlights({ highlights, title = 'Características'}: ProductHighLightsProps) {
    const id = useId();
    const list = (highlights ?? []).filter(h => h?.key && h?.value);

    if (list.length === 0) return null;

    return (
        <section className="product-highlights" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="product-highlights__title">{title}</h2>
            <dl className="product-highlights__list">
                {list.map((h, i) => (
                    <div key={`${h.key}-${i}`} className="product-highlights__item">
                        <dt className="product-highlights__key">{h.key}</dt>
                        <dd className="product-highlights__value">{h.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}