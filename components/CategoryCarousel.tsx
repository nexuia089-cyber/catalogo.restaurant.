"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight, Eye, MapPin, Phone, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Category, Site } from "@/lib/catalog";

const TAG_ICONS: Record<string, LucideIcon> = {
  "Menú digital": UtensilsCrossed,
  Reservas: CalendarCheck,
  Mapa: MapPin,
  Contacto: Phone,
};

/**
 * Posición de cada tarjeta según su distancia `d` al centro.
 * Centro: más grande y de frente. Laterales: más pequeñas, con profundidad (Z), giro 3D y menos opacidad.
 * Todo es proporcional al ancho de tarjeta (--cw), así que nada se estira: solo se escala.
 */
function placement(d: number) {
  const a = Math.abs(d);
  const sign = Math.sign(d);
  if (a > 2) {
    return { transform: `translateX(calc(var(--cw) * ${sign * 2.6})) scale(0.6)`, opacity: 0, visible: false };
  }
  const x = [0, 1.12, 1.95][a];
  const scale = [1.14, 0.88, 0.76][a];
  const rot = [0, 24, 34][a] * -sign; // gira hacia el centro
  const z = [0, -90, -180][a];
  return {
    transform: `translateX(calc(var(--cw) * ${sign * x})) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`,
    opacity: [1, 0.85, 0.55][a],
    visible: true,
  };
}

interface Props {
  category: Category;
  sites: Site[];
  onChoose: (site: Site) => void;
}

/** Carrusel infinito independiente de una categoría (coverflow). */
export default function CategoryCarousel({ category, sites, onChoose }: Props) {
  const n = sites.length;
  const [active, setActive] = useState(0);
  const idx = n ? ((active % n) + n) % n : 0; // si se vende una web, el índice se reajusta solo
  const half = Math.floor(n / 2);

  const go = (delta: number) => setActive((a) => a + delta);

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

  // Para el salto del "bucle infinito": la tarjeta que vuelve del otro lado se recoloca sin animar,
  // así no cruza volando toda la fila.
  const prevOffsets = useRef<Record<string, number>>({});
  const offsets: Record<string, number> = {};
  useEffect(() => { prevOffsets.current = offsets; });

  if (n === 0) {
    return (
      <p className="mx-auto max-w-md rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center text-stone-400">
        Todas las webs de «{category}» han sido vendidas.
      </p>
    );
  }

  const current = sites[idx];

  return (
    <div className="[--cw:clamp(150px,20vw,280px)]">
      <div
        role="group"
        aria-roledescription="carrusel"
        aria-label={category}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => { drag.current = null; }}
        className="relative h-[calc(var(--cw)*1.95)] touch-pan-y select-none overflow-hidden outline-none"
        style={{ perspective: "1400px" }}
      >
        {sites.map((site, i) => {
          const d = ((i - idx + n + half) % n) - half;
          offsets[site.slug] = d;
          const prev = prevOffsets.current[site.slug];
          const jump = prev !== undefined && Math.abs(d - prev) > 1;
          const p = placement(d);
          const isCenter = d === 0;

          const face = (
            <span
              className={`@container relative block h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#3a1119] to-[#120709] transition-[border-color,box-shadow] duration-500 ${
                isCenter
                  ? "border-2 border-[#ff2a4d] shadow-[0_0_0_1px_rgba(255,42,77,0.5),0_0_40px_6px_rgba(220,30,60,0.45)]"
                  : "border border-ruby/40 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.image} alt="" loading="lazy" draggable={false} onError={(e) => { e.currentTarget.style.display = "none"; }} className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/70" />
              {/* Solo el nombre de la categoría, limpio y grande */}
              <span className="absolute inset-0 flex items-center justify-center px-[6cqw] text-center font-serif uppercase leading-[1.05] tracking-wide text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]" style={{ fontSize: "15cqw" }}>
                {category}
              </span>
            </span>
          );

          return (
            <div
              key={site.slug}
              className="absolute left-1/2 top-1/2 aspect-[0.64] w-[var(--cw)] -ml-[calc(var(--cw)/2)] -mt-[calc(var(--cw)/0.64/2)]"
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
                <Link
                  href={`/demos/${site.slug}`}
                  data-cursor
                  aria-label={`Ver demo de ${site.name}`}
                  draggable={false}
                  onClick={(e) => { if (wasDrag.current) e.preventDefault(); }}
                  className="block h-full w-full"
                >
                  {face}
                </Link>
              ) : (
                <button
                  type="button"
                  aria-label={`Mostrar ${site.name}`}
                  onClick={() => { if (!wasDrag.current) go(d); }}
                  className="block h-full w-full cursor-pointer"
                >
                  {face}
                </button>
              )}
            </div>
          );
        })}

        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Anterior" className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-ruby/60 bg-black/50 p-2 text-cream transition hover:bg-ruby/30 md:left-8">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => go(1)} aria-label="Siguiente" className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-ruby/60 bg-black/50 p-2 text-cream transition hover:bg-ruby/30 md:right-8">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Ficha de la web centrada: aquí viven el nombre, precio y acciones (la tarjeta queda limpia) */}
      <div key={current.slug} className="animate-toast mx-auto mt-6 max-w-xl px-6 text-center">
        <h3 className="font-serif text-3xl text-cream">{current.name}</h3>
        <p className="mt-1 text-sm text-stone-400">{current.tagline}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {current.includes.map((tag) => {
            const Icon = TAG_ICONS[tag] ?? CheckCircle2;
            return (
              <li key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-stone-300">
                <Icon size={13} className="text-ruby" /> {tag}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 font-serif text-3xl text-cream">
          {current.price} €<span className="ml-2 font-sans text-xs text-stone-500">pago único</span>
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/demos/${current.slug}`} className="inline-flex items-center justify-center gap-2 rounded-lg border border-ruby/60 px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-ruby/20">
            <Eye size={16} /> Ver Demo en Vivo
          </Link>
          <button onClick={() => onChoose(current)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-cream px-5 py-2.5 text-sm font-semibold text-ruby-deep transition hover:opacity-90">
            <ShoppingBag size={16} /> Elegir esta Web
          </button>
        </div>
      </div>
    </div>
  );
}
