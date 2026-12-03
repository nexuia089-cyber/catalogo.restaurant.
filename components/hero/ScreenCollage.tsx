"use client";

import { useState } from "react";

interface Shot {
  id: string;
  title: string;
  tag: string;
  img: string;
  /** Posición y tamaño en % del contenedor + orientación 3D base. */
  pos: string;
  rot: string;
  z: number;
  row: 0 | 1;
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=75`;

// Orden: arriba-izq, arriba-der, abajo-izq, abajo-der (como en el diseño).
const SHOTS: Shot[] = [
  { id: "asian", title: "Asian Fusion", tag: "Sushi & Asiático", img: u("photo-1553621042-f6e147245754"), pos: "left-[2%] top-[4%]", rot: "rotateY(14deg) rotateX(6deg) rotateZ(-6deg)", z: 2, row: 0 },
  { id: "dessert", title: "Artisan Desserts", tag: "Pastelería", img: u("photo-1606313564200-e75d5e30476c"), pos: "right-[0%] top-[0%]", rot: "rotateY(-14deg) rotateX(6deg) rotateZ(5deg)", z: 1, row: 0 },
  { id: "trattoria", title: "Trattoria Rustica", tag: "Pizzería", img: u("photo-1621996346565-e3dbc646d9a9"), pos: "left-[0%] bottom-[2%]", rot: "rotateY(12deg) rotateX(-5deg) rotateZ(4deg)", z: 3, row: 1 },
  { id: "brunch", title: "Cafe brunch", tag: "Cafetería / Brunch", img: u("photo-1495474472287-4d71bcdd2085"), pos: "right-[2%] bottom-[0%]", rot: "rotateY(-12deg) rotateX(-5deg) rotateZ(-5deg)", z: 2, row: 1 },
];

/**
 * Cuatro capturas flotantes con perspectiva.
 * - Hover: la capturada se eleva (translateZ + escala) y gana nitidez; las demás bajan un 10 % de opacidad.
 * - `activeRow` (carrusel): el par de capturas activo brilla un poco más.
 */
export default function ScreenCollage({ activeRow }: { activeRow: 0 | 1 }) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[640px]" style={{ perspective: "1400px" }}>
      {SHOTS.map((s, i) => {
        const isHover = hover === s.id;
        const dimmed = hover !== null && !isHover;
        return (
          <a
            key={s.id}
            href="#catalogo"
            data-cursor
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(s.id)}
            onBlur={() => setHover(null)}
            aria-label={`Ver ${s.title} en el catálogo`}
            className={`float-card absolute w-[49%] ${s.pos}`}
            style={{ zIndex: isHover ? 10 : s.z, animationDelay: `${i * -1.7}s` }}
          >
            <div
              className="overflow-hidden rounded-xl border border-ruby/70 bg-[#0e0507] transition-all duration-500 ease-out"
              style={{
                transform: isHover ? `${s.rot.replace(/rotateZ\(.*?\)/, "rotateZ(0deg)")} translateZ(60px) scale(1.04)` : s.rot,
                opacity: dimmed ? 0.9 : 1,
                filter: dimmed ? "brightness(0.9) saturate(0.9)" : isHover ? "brightness(1.08)" : "none",
                boxShadow: isHover
                  ? "0 30px 70px -10px rgba(0,0,0,.9), 0 0 60px 6px rgba(190,25,55,.35)"
                  : s.row === activeRow
                    ? "0 24px 60px -12px rgba(0,0,0,.85), 0 0 40px 2px rgba(190,25,55,.22)"
                    : "0 24px 60px -12px rgba(0,0,0,.85)",
              }}
            >
              {/* Barra de navegador */}
              <div className="flex items-center gap-1.5 border-b border-ruby/30 bg-[#1a0a0d] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-ruby/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-ruby/30" />
              </div>
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#2a0f15] to-[#0e0507]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt=""
                  loading="eager"
                  onError={(e) => { e.currentTarget.style.opacity = "0"; }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
                <p className="absolute left-3 top-2 font-sans text-[8px] uppercase tracking-[0.2em] text-cream/80">{s.tag}</p>
                <div className="absolute inset-x-3 bottom-3">
                  <p className="font-serif text-lg leading-none text-cream md:text-xl">{s.title}</p>
                  <span className="mt-2 inline-block rounded-full bg-cream px-2.5 py-1 text-[7px] font-semibold uppercase tracking-wider text-ruby-deep">
                    Reservar mesa
                  </span>
                </div>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
