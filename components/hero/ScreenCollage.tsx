"use client";

import { useState } from "react";

/**
 * Collage decorativo de 4 portadas inclinadas y en cascada sobre el resplandor rubí.
 * - Puramente visual: sin enlaces, sin clic y sin cambio de cursor.
 * - Todo se mide en % / cqw del contenedor, así la composición escala igual en cualquier pantalla.
 * - Hover (solo efecto visual): la portada se eleva y gana nitidez; las demás bajan un 10 % de opacidad.
 */

type Variant = "dark" | "light";

interface Shot {
  id: string;
  title: string;
  variant: Variant;
  imgs: string[];
  /** Centro de la tarjeta (% del contenedor) y ancho (% del contenedor). */
  cx: number;
  cy: number;
  w: number;
  /** Orientación 3D base (grados). */
  rx: number;
  ry: number;
  rz: number;
  z: number;
  row: 0 | 1;
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=75`;

// Orden de lectura: arriba-izq, arriba-der, abajo-izq, abajo-der. Cascada: Asian y Cafe brunch quedan delante.
const SHOTS: Shot[] = [
  { id: "asian", title: "Asian Fusion", variant: "dark", imgs: [u("photo-1553621042-f6e147245754")], cx: 29, cy: 26, w: 55, rx: 8, ry: 10, rz: -18, z: 3, row: 0 },
  { id: "dessert", title: "Artisan Desserts", variant: "light", imgs: [u("photo-1606313564200-e75d5e30476c"), u("photo-1488477181946-6428a0291777")], cx: 75, cy: 34, w: 47, rx: 6, ry: -12, rz: 11, z: 1, row: 0 },
  { id: "trattoria", title: "Trattoria Rustica", variant: "light", imgs: [u("photo-1621996346565-e3dbc646d9a9"), u("photo-1473093295043-cdd812d0e601")], cx: 26, cy: 62, w: 52, rx: 6, ry: 8, rz: -14, z: 2, row: 1 },
  { id: "brunch", title: "Cafe brunch", variant: "dark", imgs: [u("photo-1495474472287-4d71bcdd2085")], cx: 60, cy: 74, w: 56, rx: 6, ry: -6, rz: -12, z: 4, row: 1 },
];

const ASPECT = 0.625; // alto / ancho de cada portada

/** Imagen con fondo de respaldo: si no carga, se queda el degradado en lugar de un icono roto. */
function Photo({ src, className }: { src: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-[#4a1a22] to-[#1a0a0d] ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="eager" onError={(e) => { e.currentTarget.style.display = "none"; }} className="h-full w-full object-cover" />
    </div>
  );
}

function MiniNav({ dark }: { dark: boolean }) {
  return (
    <div className="flex items-center justify-between" style={{ fontSize: "1.3cqw" }}>
      <span className={`font-serif tracking-wider ${dark ? "text-cream" : "text-[#3a2a22]"}`} style={{ fontSize: "1.7cqw" }}>CUVÉE</span>
      <span className="flex gap-[1.4cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[0.35cqw] w-[2.6cqw] rounded-full ${dark ? "bg-cream/50" : "bg-[#3a2a22]/30"}`} />
        ))}
        <span className="h-[1cqw] w-[3cqw] rounded-[0.2cqw] bg-[#c98b5a]" />
      </span>
    </div>
  );
}

function Screen({ s }: { s: Shot }) {
  if (s.variant === "dark") {
    return (
      <div className="relative h-full w-full bg-[#0e0507]">
        <Photo src={s.imgs[0]} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/85" />
        <div className="relative flex h-full flex-col p-[1.8cqw]">
          <MiniNav dark />
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="font-serif text-cream" style={{ fontSize: "4.4cqw", lineHeight: 1 }}>{s.title}</p>
            <span className="mt-[1cqw] h-[0.35cqw] w-[9cqw] rounded-full bg-cream/40" />
            <span className="mt-[1.2cqw] h-[1.5cqw] w-[6cqw] rounded-[0.3cqw] bg-[#c98b5a]" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col bg-[#f7f2ea] p-[1.8cqw]">
      <MiniNav dark={false} />
      <p className="mt-[1.6cqw] text-center font-serif text-[#2e2019]" style={{ fontSize: "3.2cqw", lineHeight: 1 }}>{s.title}</p>
      <div className="mt-[1.6cqw] grid flex-1 grid-cols-2 gap-[2cqw] px-[2cqw]">
        {s.imgs.map((src) => (
          <div key={src} className="flex flex-col items-center">
            <Photo src={src} className="aspect-square w-[78%] rounded-full" />
            <span className="mt-[0.8cqw] h-[0.45cqw] w-[70%] rounded-full bg-[#3a2a22]/30" />
            <span className="mt-[0.5cqw] h-[0.45cqw] w-[45%] rounded-full bg-[#3a2a22]/20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ScreenCollage({ activeRow }: { activeRow: 0 | 1 }) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div
      role="img"
      aria-label="Cuatro ejemplos de webs de restaurantes: Asian Fusion, Artisan Desserts, Trattoria Rustica y Cafe brunch"
      className="relative mx-auto aspect-[850/780] w-full max-w-[660px]"
      style={{ perspective: "1600px", containerType: "inline-size" }}
    >
      {SHOTS.map((s, i) => {
        const isHover = hover === s.id;
        const dimmed = hover !== null && !isHover;
        const rz = isHover ? s.rz * 0.6 : s.rz; // se endereza un poco al elevarse
        return (
          <div
            key={s.id}
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover(null)}
            className="float-card absolute"
            style={{
              left: `${s.cx}%`,
              top: `${s.cy}%`,
              width: `${s.w}%`,
              // Los márgenes en % se miden contra el ancho del contenedor: centran la tarjeta en (cx, cy).
              marginLeft: `${-s.w / 2}%`,
              marginTop: `${-(s.w * ASPECT) / 2}%`,
              aspectRatio: `${1 / ASPECT}`,
              zIndex: isHover ? 10 : s.z,
              animationDelay: `${i * -1.7}s`,
            }}
          >
            <div
              className="h-full w-full overflow-hidden rounded-[1.6cqw] border border-ruby transition-all duration-500 ease-out"
              style={{
                transform: `rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${rz}deg) ${isHover ? "translateZ(60px) scale(1.04)" : ""}`,
                opacity: dimmed ? 0.9 : 1,
                filter: isHover ? "brightness(1.06)" : dimmed ? "brightness(0.92)" : "none",
                boxShadow: isHover
                  ? "0 40px 80px -12px rgba(0,0,0,.9), 0 0 70px 8px rgba(190,25,55,.4)"
                  : s.row === activeRow
                    ? "0 30px 70px -14px rgba(0,0,0,.85), 0 0 50px 4px rgba(190,25,55,.3)"
                    : "0 30px 70px -14px rgba(0,0,0,.85), 0 0 30px 0 rgba(190,25,55,.15)",
              }}
            >
              <Screen s={s} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
