"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { CATEGORIES, CATEGORY_COVERS, CATEGORY_DEMOS, categorySlug, type Category } from "@/lib/catalog";
import { versioned } from "@/lib/assets";

/**
 * Posición de cada tarjeta según su distancia `d` al centro.
 * Centro: más grande y de frente. Laterales: más pequeñas, con profundidad (Z), giro 3D y menos opacidad.
 * Todo es proporcional al ancho de tarjeta (--cw), así que nada se estira: solo se escala.
 */
function placement(d: number) {
  const a = Math.abs(d);
  const sign = Math.sign(d);
  if (a > 2) {
    return { transform: `translateX(calc(var(--cw) * ${sign * 2.3})) scale(0.5)`, opacity: 0, visible: false };
  }
  // Tarjetas horizontales (16:10): desplazamientos algo menores que con las verticales para que las laterales asomen sin estirarse.
  const x = [0, 0.96, 1.7][a];
  const scale = [1.1, 0.8, 0.64][a];
  const rot = [0, 30, 40][a] * -sign; // gira hacia el centro
  const z = [0, -110, -220][a];
  return {
    transform: `translateX(calc(var(--cw) * ${sign * x})) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`,
    opacity: [1, 0.85, 0.55][a],
    visible: true,
  };
}

interface Props {
  active: number;
  onChange: (index: number) => void;
}

/**
 * Carrusel infinito (coverflow) de las 5 categorías: una tarjeta por categoría.
 * `active` es el índice acumulado (puede crecer sin límite); el módulo da el bucle continuo.
 */
export default function CategoryCarousel({ active, onChange }: Props) {
  const n = CATEGORIES.length;
  const idx = ((active % n) + n) % n;
  const half = Math.floor(n / 2);
  const go = (delta: number) => onChange(active + delta);

  // Arrastre / swipe (ratón y táctil)
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const wasDrag = useRef(false);
  const onDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX, moved: false }; };
  const onMove = (e: React.PointerEvent) => {
    if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    wasDrag.current = !!d?.moved;
    if (d?.moved) {
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    }
  };

  // Salto del bucle: la tarjeta que reaparece por el otro lado se recoloca sin animar,
  // para que no cruce volando toda la fila.
  const prevOffsets = useRef<Record<string, number>>({});
  const offsets: Record<string, number> = {};
  useEffect(() => { prevOffsets.current = offsets; });

  return (
    // --cw: ancho de tarjeta. Móvil: casi toda la pantalla; escritorio: un tercio del ancho, limitado por el alto disponible.
    <div className="[--cw:clamp(220px,min(80vw,calc((100dvh-25rem)*1.3)),440px)] md:[--cw:clamp(260px,min(38vw,calc((100dvh-22rem)*1.3)),620px)]">
      <div
        role="group"
        aria-roledescription="carrusel"
        aria-label="Plantillas web por categoría"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => { drag.current = null; }}
        className="relative h-[calc(var(--cw)*0.8)] touch-pan-y select-none overflow-hidden outline-none"
        style={{ perspective: "1400px" }}
      >
        {CATEGORIES.map((category: Category, i) => {
          const d = ((i - idx + n + half) % n) - half;
          offsets[category] = d;
          const prev = prevOffsets.current[category];
          const jump = prev !== undefined && Math.abs(d - prev) > 1;
          const p = placement(d);
          const isCenter = d === 0;

          const face = (
            <span
              className={`@container relative flex h-full w-full flex-col overflow-hidden rounded-[18px] bg-[#120c0d] transition-[border-color,box-shadow] duration-500 ${
                isCenter
                  ? "border-2 border-[#e5323f] shadow-[0_0_0_1px_rgba(229,50,63,0.45),0_0_46px_8px_rgba(229,50,63,0.42)]"
                  : "border border-white/15 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.95)]"
              }`}
            >
              {/* Barra de ventana de navegador: 3 botones, URL de la demo y etiqueta de plantilla */}
              <span aria-hidden className="flex h-[7cqw] shrink-0 items-center gap-[1.6cqw] border-b border-white/10 bg-[#201a1b] px-[2.4cqw]">
                <span className="flex shrink-0 gap-[1cqw]">
                  <i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#ff5f57]" />
                  <i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#febc2e]" />
                  <i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#28c840]" />
                </span>
                <span className="flex h-[4.4cqw] min-w-0 flex-1 items-center justify-center gap-[1cqw] truncate rounded-full bg-black/45 px-[2cqw] font-sans text-[max(7px,2.2cqw)] text-[#d9d2c8]">
                  <Lock aria-hidden className="h-[2cqw] w-[2cqw] shrink-0 text-[#9c948a]" />
                  <span className="truncate">cuvee.design/demo-{categorySlug(category)}</span>
                </span>
                <span
                  className={`shrink-0 rounded-full border px-[1.6cqw] py-[0.6cqw] font-sans text-[max(6px,1.55cqw)] font-semibold uppercase leading-none tracking-[0.12em] ${
                    isCenter ? "border-[#e5323f]/70 bg-[#e5323f]/20 text-[#ffd9dc]" : "border-white/20 bg-white/5 text-[#cfc7bc]"
                  }`}
                >
                  {isCenter ? (
                    <>
                      <span className="hidden @min-[420px]:inline">Plantilla web completa · </span>Demo disponible
                    </>
                  ) : (
                    "Plantilla web"
                  )}
                </span>
              </span>
              {/* Cuerpo: captura real (escritorio, horizontal) de una web de la categoría, con su barra de navegación y botones */}
              <span className="relative block min-h-0 flex-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={versioned(CATEGORY_COVERS[category])}
                  alt=""
                  width={960}
                  height={600}
                  loading={Math.abs(d) <= 1 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                {/* Barra de navegación del sitio */}
                <span aria-hidden className="absolute inset-x-0 top-0 flex h-[7.4cqw] items-center justify-between gap-[2cqw] border-b border-white/10 bg-[#0d0909]/95 px-[3.2cqw] font-sans">
                  <span className="cat-serif text-[max(9px,3cqw)] font-bold tracking-[0.14em] text-[#f4efe8]">CUVÉE</span>
                  <span className="hidden items-center gap-[2.6cqw] text-[max(7px,1.9cqw)] text-[#e2dad0] @min-[340px]:flex">
                    <span>Carta</span>
                    <span>Horarios</span>
                    <span>Reservas</span>
                    <span>Contacto</span>
                  </span>
                  <span className="rounded-full bg-[#e5323f] px-[2cqw] py-[0.9cqw] text-[max(7px,1.8cqw)] font-semibold leading-none text-white">Reservar Mesa</span>
                </span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-black via-black/75 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-[4cqw] pb-[3.6cqw] text-center">
                  <span
                    className="cat-serif font-bold uppercase leading-[1.02] text-[#f4efe8] [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]"
                    style={{ fontSize: category.length > 9 ? "7.6cqw" : "9cqw" }}
                  >
                    {category}
                  </span>
                  <span
                    className={`mt-[1cqw] font-sans text-[max(8px,2.3cqw)] leading-snug text-[#e9c9a0] transition-opacity duration-500 ${isCenter ? "opacity-100" : "hidden"}`}
                  >
                    {CATEGORY_DEMOS[category].tagline}
                  </span>
                  {/* Botones de acción de la web */}
                  <span aria-hidden className="mt-[2.2cqw] flex flex-wrap justify-center gap-[1.4cqw] font-sans text-[max(7px,1.85cqw)] font-medium leading-none">
                    <span className="rounded-full bg-[#e5323f] px-[2.2cqw] py-[1.2cqw] text-white">Ver Menú Digital</span>
                    <span className="rounded-full border border-white/40 bg-black/40 px-[2.2cqw] py-[1.2cqw] text-[#f4efe8]">Ubicación en Antibes</span>
                    <span className="rounded-full border border-white/40 bg-black/40 px-[2.2cqw] py-[1.2cqw] text-[#f4efe8]">Horarios</span>
                  </span>
                </span>
              </span>
            </span>
          );

          return (
            <div
              key={category}
              className="absolute left-1/2 top-1/2 aspect-[1.6] w-[var(--cw)] -ml-[calc(var(--cw)/2)] -mt-[calc(var(--cw)/1.6/2)]"
              style={{
                transform: p.transform,
                opacity: p.opacity,
                zIndex: 10 - Math.abs(d),
                pointerEvents: p.visible ? "auto" : "none",
                transition: jump ? "none" : "transform 600ms cubic-bezier(.22,.8,.26,1), opacity 600ms",
              }}
              aria-hidden={!p.visible}
            >
              {isCenter ? (
                // La central abre las webs de esa categoría
                <Link
                  href={`/catalogo/${categorySlug(category)}`}
                  data-cursor
                  aria-label={`Ver las webs de ${category}`}
                  draggable={false}
                  onClick={(e) => { if (wasDrag.current) e.preventDefault(); }}
                  className="block h-full w-full"
                >
                  {face}
                </Link>
              ) : (
                <button
                  type="button"
                  aria-label={`Mostrar ${category}`}
                  onClick={() => { if (!wasDrag.current) go(d); }}
                  className="block h-full w-full cursor-pointer"
                >
                  {face}
                </button>
              )}
            </div>
          );
        })}

        <button onClick={() => go(-1)} aria-label="Anterior" className="absolute left-3 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#e5323f]/70 bg-black/60 text-[#f4efe8] transition hover:bg-[#e5323f]/25 md:left-8 md:h-14 md:w-14">
          <ChevronLeft size={22} />
        </button>
        <button onClick={() => go(1)} aria-label="Siguiente" className="absolute right-3 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#e5323f]/70 bg-black/60 text-[#f4efe8] transition hover:bg-[#e5323f]/25 md:right-8 md:h-14 md:w-14">
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
