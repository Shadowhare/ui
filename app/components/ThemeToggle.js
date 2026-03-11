"use client";

import { useState, useEffect, createContext, useContext } from "react";
import PixelTransition from "./PixelTransition";

const ThemeContext = createContext({ theme: "dark", toggle: () => { } });

export function useTheme() {
    return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("dark");
    const [transitionTrigger, setTransitionTrigger] = useState(0);

    useEffect(() => {
        const stored = localStorage.getItem("shadowhare-theme") || "dark";
        setTheme(stored);
        document.documentElement.setAttribute("data-theme", stored);
    }, []);

    const toggle = () => {
        setTransitionTrigger((t) => t + 1);
        // Delay the actual theme change to let the pixelation cover the screen first
        setTimeout(() => {
            const next = theme === "dark" ? "light" : "dark";
            setTheme(next);
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("shadowhare-theme", next);
        }, 400);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggle }}>
            <PixelTransition trigger={transitionTrigger} />
            {children}
        </ThemeContext.Provider>
    );
}

export default function ThemeToggle() {
    const { theme, toggle } = useTheme();

    return (
        <button
            className="themeToggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
            <span className={`themeToggleLabel ${theme === "dark" ? "themeToggleLabelActive" : ""}`}>
                Dark
            </span>
            <div className="themeToggleTrack">
                <div className={`themeToggleThumb ${theme === "light" ? "themeToggleThumbLight" : ""}`} />
            </div>
            <span className={`themeToggleLabel ${theme === "light" ? "themeToggleLabelActive" : ""}`}>
                Light
            </span>
        </button>
    );
}
