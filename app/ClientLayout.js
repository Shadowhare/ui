"use client";

import { ThemeProvider } from "./components/ThemeToggle";
import ScrollObserver from "./components/ScrollObserver";

export default function ClientLayout({ children }) {
    return (
        <ThemeProvider>
            <ScrollObserver />
            {children}
        </ThemeProvider>
    );
}
