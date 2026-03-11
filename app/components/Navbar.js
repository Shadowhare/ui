"use client";

import { useState } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="navbar" id="navbar">
            <div className="container navbarInner">
                <a href="/" className="navbarLogo" aria-label="Shadowhare home">
                    <Image
                        src="/logo-mark-cropped.png"
                        alt="Shadowhare"
                        width={520}
                        height={582}
                        className="navbarLogoMark"
                    />
                    <span className="navbarWordmark">Shadowhare</span>
                </a>
                <div className={`navbarLinks${mobileOpen ? " open" : ""}`}>
                    <a href="/#pipeline" className="navbarLink" onClick={() => setMobileOpen(false)}>
                        How It Works
                    </a>
                    <a href="/#detectors" className="navbarLink" onClick={() => setMobileOpen(false)}>
                        Detectors
                    </a>
                    <a href="/#cli" className="navbarLink" onClick={() => setMobileOpen(false)}>
                        CLI
                    </a>
                    <a href="/#ci" className="navbarLink" onClick={() => setMobileOpen(false)}>
                        CI
                    </a>
                    <a href="#" className="navbarLink" onClick={() => setMobileOpen(false)}>
                        Docs
                    </a>
                </div>
                <div className="navbarActions">
                    <ThemeToggle />
                    <a href="#cli" className="btn btnPrimary btnSm" id="nav-cta">
                        Install
                    </a>
                </div>
                <button
                    className="navbarMobileToggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
