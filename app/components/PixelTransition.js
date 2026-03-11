"use client";

import { useEffect, useRef, useCallback } from "react";

export default function PixelTransition({ trigger }) {
    const canvasRef = useRef(null);
    const prevTrigger = useRef(trigger);

    const runTransition = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;

        const pixelSize = 12;
        const cols = Math.ceil(w / pixelSize);
        const rows = Math.ceil(h / pixelSize);
        const total = cols * rows;

        // Build shuffled index array
        const indices = Array.from({ length: total }, (_, i) => i);
        for (let i = total - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }

        canvas.style.display = "block";
        const color = document.documentElement.getAttribute("data-theme") === "light" ? "#FAFBFC" : "#0E1117";
        const perFrame = Math.ceil(total / 20);
        let drawn = 0;

        function animateIn() {
            ctx.fillStyle = color;
            for (let i = 0; i < perFrame && drawn < total; i++, drawn++) {
                const idx = indices[drawn];
                const x = (idx % cols) * pixelSize;
                const y = Math.floor(idx / cols) * pixelSize;
                ctx.fillRect(x, y, pixelSize, pixelSize);
            }
            if (drawn < total) {
                requestAnimationFrame(animateIn);
            } else {
                // Hold briefly then dissolve out
                setTimeout(() => {
                    let cleared = 0;
                    // Re-shuffle for dissolve out
                    for (let i = total - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [indices[i], indices[j]] = [indices[j], indices[i]];
                    }
                    function animateOut() {
                        for (let i = 0; i < perFrame && cleared < total; i++, cleared++) {
                            const idx = indices[cleared];
                            const x = (idx % cols) * pixelSize;
                            const y = Math.floor(idx / cols) * pixelSize;
                            ctx.clearRect(x, y, pixelSize, pixelSize);
                        }
                        if (cleared < total) {
                            requestAnimationFrame(animateOut);
                        } else {
                            canvas.style.display = "none";
                        }
                    }
                    animateOut();
                }, 100);
            }
        }
        animateIn();
    }, []);

    useEffect(() => {
        if (prevTrigger.current !== trigger) {
            prevTrigger.current = trigger;
            runTransition();
        }
    }, [trigger, runTransition]);

    return (
        <canvas
            ref={canvasRef}
            className="pixelTransitionCanvas"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: 9999,
                pointerEvents: "none",
                display: "none",
            }}
        />
    );
}
