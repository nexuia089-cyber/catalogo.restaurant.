"use client";

import { useEffect, useRef } from "react";

/**
 * Partículas rubí que suben despacio por el fondo de la portada (canvas).
 * Puramente decorativo. Se detiene con la pestaña oculta y queda estático con prefers-reduced-motion.
 */
export default function HeroParticles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; hue: string };
    let W = 0, H = 0, parts: P[] = [], raf = 0;

    const count = () => Math.round(Math.min(110, Math.max(45, (W * H) / 14000)));
    const mk = (y?: number): P => ({
      x: Math.random() * W,
      y: y ?? Math.random() * H,
      r: 0.5 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(0.06 + Math.random() * 0.22),
      a: 0.15 + Math.random() * 0.55,
      tw: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.7 ? "232,64,95" : "179,32,58",
    });
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: count() }, () => mk());
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        const a = p.a * (0.65 + 0.35 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = `rgba(${p.hue},${a})`;
        ctx.shadowColor = `rgba(${p.hue},${a})`;
        ctx.shadowBlur = p.r * 6;
        ctx.fill();
      }
    };
    const step = () => {
      if (!document.hidden) {
        for (const p of parts) {
          p.x += p.vx;
          p.y += p.vy;
          p.tw += 0.02;
          if (p.y < -6) Object.assign(p, mk(H + 6));
          if (p.x < -6) p.x = W + 6;
          else if (p.x > W + 6) p.x = -6;
        }
        draw();
      }
      raf = requestAnimationFrame(step);
    };

    const onResize = () => { size(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    size();
    if (reduce) draw();
    else raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
