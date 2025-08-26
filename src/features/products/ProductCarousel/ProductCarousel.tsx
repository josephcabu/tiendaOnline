import { useState, useId } from 'react';
import './ProductCarousel.scss';

export function ProductCarousel({ images }: { images: string[] }) {
    const [idx, setIdx] = useState(0);
    const carouselId = useId();
    const total = images.length;

    const prev = () => {
        setIdx((i: number) => (i - 1 + total) % total)
    };
    const next = () => {
        setIdx((i: number) => (i + 1) % total);
    };

    return (
        <div className="product-carousel" role="region" aria-roledescription="carrusel" aria-labelledby={`${carouselId}-label`}>
            <h4 id={`${carouselId}-label`} className="visually-hidden">Galería de imágenes</h4>
            <div className="product-carousel__viewport" aria-live="polite">
                <img src={images[idx]} alt={`Imagen ${idx + 1} de ${total}`} />
            </div>
            <div className="product-carousel__controls">
                <button onClick={prev} aria-label="Anterior">◀</button>
                <span aria-live="polite" aria-atomic>{idx + 1} / {total}</span>
                <button onClick={next} aria-label="Siguiente">▶</button>
            </div>
            <ul className="product-carousel__thumbs" role="list">
                {images.map((src, i) => (
                    <li key={src} className="product-carousel__thumbs__thumb">
                        <button aria-label={`Ver imagen ${i + 1}`} aria-current={i === idx} onClick={() => setIdx(i)}>
                            <img src={src} alt="Imagen producto" />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}