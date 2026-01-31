"use client";

import { useEffect, useRef } from "react";

export function DNAHelix() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let time = 0;

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };

        resize();
        window.addEventListener("resize", resize);

        const particles: { x: number; y: number; size: number; speed: number; opacity: number }[] = [];

        // Create floating particles
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: Math.random() * canvas.offsetWidth,
                y: Math.random() * canvas.offsetHeight,
                size: Math.random() * 2 + 1,
                speed: Math.random() * 0.3 + 0.1,
                opacity: Math.random() * 0.3 + 0.1,
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
            time += 0.005;

            // Draw DNA helix strands
            const centerX = canvas.offsetWidth / 2;
            const amplitude = 60;
            const frequency = 0.015;

            ctx.strokeStyle = "rgba(5, 150, 105, 0.15)";
            ctx.lineWidth = 2;

            // Left strand
            ctx.beginPath();
            for (let y = 0; y < canvas.offsetHeight; y += 3) {
                const x = centerX + Math.sin(y * frequency + time) * amplitude;
                if (y === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Right strand
            ctx.beginPath();
            for (let y = 0; y < canvas.offsetHeight; y += 3) {
                const x = centerX + Math.sin(y * frequency + time + Math.PI) * amplitude;
                if (y === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw connecting lines (base pairs)
            ctx.strokeStyle = "rgba(5, 150, 105, 0.08)";
            ctx.lineWidth = 1;
            for (let y = 20; y < canvas.offsetHeight; y += 40) {
                const x1 = centerX + Math.sin(y * frequency + time) * amplitude;
                const x2 = centerX + Math.sin(y * frequency + time + Math.PI) * amplitude;
                ctx.beginPath();
                ctx.moveTo(x1, y);
                ctx.lineTo(x2, y);
                ctx.stroke();
            }

            // Draw floating particles
            particles.forEach((particle) => {
                particle.y -= particle.speed;
                if (particle.y < -10) {
                    particle.y = canvas.offsetHeight + 10;
                    particle.x = Math.random() * canvas.offsetWidth;
                }

                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(5, 150, 105, ${particle.opacity})`;
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.6 }}
        />
    );
}
