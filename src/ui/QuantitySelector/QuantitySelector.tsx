import { useId } from 'react';
import './QuantitySelector.scss';

export function QuantitySelector({ value, onChange, min = 1, max = 99 }:{
    value: number; onChange: (n:number) => void; min?: number; max?: number;
}) {
    const id = useId();
    return (
        <div className="quantity-selector" role="group" aria-labelledby={`${id}-label`}>
            <span id={`${id}-label`} className="visually-hidden">Cantidad</span>
            <button className="quantity-selector__addition" type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Disminuir cantidad">−</button>
            <input
                className="quantity-selector__input"
                type="number"
                inputMode="numeric"
                aria-label="Cantidad"
                min={min}
                max={max}
                value={value}
                onChange={e => onChange(Math.max(min, Math.min(max, Number(e.target.value) || min)))}
            />
            <button className="quantity-selector__subtraction" type="button" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Aumentar cantidad">+</button>
        </div>
    );
}