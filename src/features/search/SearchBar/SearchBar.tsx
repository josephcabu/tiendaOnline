import { useMemo, useState, useRef } from "react";
import type { FormEvent } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import { SUGGESTIONS } from "../suggestions";

import "./SearchBar.scss";

export function SearchBar() {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const qDebounced = useDebounce(query, 200);
    const nav = useNavigate();
    const formRef = useRef<HTMLFormElement>(null);

    const filtered = useMemo(
        () => SUGGESTIONS.filter(s => s.toLowerCase().includes(qDebounced.toLowerCase())),
        [qDebounced]
    );

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        nav(`/?q=${encodeURIComponent(query.trim())}`);
    };
  
    const handleFocus = () => {
        setOpen(true);
    }

    const handleBlur = (e: React.FocusEvent<HTMLFormElement>) => {
        const next = e.relatedTarget as Node | null;
        if (!formRef.current?.contains(next)){
            setOpen(false);
        };
    }

    const showSuggestions = open && filtered.length > 0;

    return (
        <form
            ref={formRef}
            className="search" 
            role="search" 
            aria-label="Buscar productos"
            onSubmit={onSubmit}
            onFocus={handleFocus}
            onBlur={handleBlur}
        >
            <label className="visually-hidden" htmlFor="search-input">Buscar productos</label>
            <div className="search__control">
                <input
                    id="search-input"
                    className="search__input"
                    name="q"
                    type="search"
                    autoComplete="off"
                    placeholder="¿Qué estás buscando?"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    aria-autocomplete="list"
                    aria-controls="search-suggestions"
                    aria-expanded={showSuggestions}
                    aria-haspopup="listbox"
                />
                <button type="submit" className="search__icon" aria-label="Ejecutar búsqueda">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="2"/>
                        <path d="M21 21l-4.3-4.3" fill="none" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                </button>
            </div>
         
            {showSuggestions && (
                <ul id="search-suggestions" role="listbox" aria-label="Sugerencias" className="search__suggestions">
                    {filtered.map(s => (
                        <li key={s} role="option" className="search__suggestions__option">
                            <button type="button" onClick={() => { setQuery(s); nav(`/?q=${encodeURIComponent(s)}`); }}>
                                {s}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </form>
    );
}
