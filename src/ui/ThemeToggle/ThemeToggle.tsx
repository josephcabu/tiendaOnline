import { useEffect, useState } from "react";
import "./ThemeToggle.scss"

export function ThemeToggle() {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    useEffect(() => {
        const current =
            document.documentElement.getAttribute("data-theme") === "dark"
            ? "dark"
            : "light";
        setTheme(current);
    }, []);

    const toggle = () => {
        const next = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        setTheme(next);
    };

    return (
        <div className="theme-toggle">
            <button className="theme-toggle__button" onClick={toggle} aria-label="Cambiar tema">
                {theme === "dark" ? "☀️" : "🌙"}
            </button>
        </div>
    );
}