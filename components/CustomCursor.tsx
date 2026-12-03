"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor personalizado: punto rubí con halo que sigue al ratón con suavizado (lerp en rAF).
 * Crece al pasar por enlaces, botones y elementos con [data-cursor].
 * Solo se activa en dispositivos con puntero fino (no táctiles) y respeta prefers-reduced-motion.
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.documentElement.classList.add("has-custom-cursor");
    let tx = -100, ty = -100, x = -100, y = -100, scale = 1, targetScale = 1, raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
      const t = e.target as Element | null;
      targetScale = t?.closest("a, button, input, [role='tab'], [data-cursor]") ? 2.6 : 1;
    };
    const onLeave = () => { el.style.opacity = "0"; };

    const tick = () => {
      const k = reduce ? 1 : 0.18; // factor de suavizado
      x += (tx - x) * k;
      y += (ty - y) * k;
      scale += (targetScale - scale) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] h-3 w-3 rounded-full bg-ruby opacity-0 shadow-[0_0_18px_6px_rgba(200,30,60,0.55)] mix-blend-screen transition-opacity"
    />
  );
}
