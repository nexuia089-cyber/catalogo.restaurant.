"use client";

import { useState } from "react";
import { CATEGORY_COVERS, type Category } from "@/lib/catalog";
import { versioned } from "@/lib/assets";

/**
 * Collage decorativo de 4 webs reales del catálogo (mismo frame que el carrusel), inclinadas y en cascada sobre el resplandor rubí.
 * - Puramente visual: sin enlaces, sin clic y sin cambio de cursor.
 * - Todo se mide en % / cqw del contenedor, así la composición escala igual en cualquier pantalla.
 * - Hover (solo efecto visual): la portada se eleva y gana nitidez; las demás bajan un 10 % de opacidad.
 */

interface Shot {
  category: Category;
  /** Centro de la tarjeta (% del contenedor) y ancho (% del contenedor). */
  cx: number;
  cy: number;
  w: number;
  /** Orientación 3D base (grados). */
  rx: number;
  ry: number;
  rz: number;
  z: number;
}

// Orden de lectura: arriba-izq, arriba-der, abajo-izq, abajo-der. Cascada: Italiano va delante para que se vea completa.
// Cada tarjeta muestra la captura real de escritorio (960×600) de una web de la categoría, la misma que usa el carrusel del catálogo.
const SHOTS: Shot[] = [
  { category: "Asiático", cx: 29, cy: 25, w: 55, rx: 8, ry: 10, rz: -18, z: 2 },
  { category: "Postres", cx: 75, cy: 34, w: 47, rx: 6, ry: -12, rz: 11, z: 1 },
  { category: "Italiano", cx: 27, cy: 63, w: 54, rx: 6, ry: 8, rz: -14, z: 4 },
  { category: "Café & Brunch", cx: 62, cy: 75, w: 54, rx: 6, ry: -6, rz: -12, z: 3 },
];

const ASPECT = 0.625; // alto / ancho de cada portada (16:10, como en el catálogo)
const GROW = 1.06;

/** Frame igual al de las tarjetas del catálogo: barra de ventana, captura real y nombre de la categoría. */
function Screen({ s }: { s: Shot }) {
  return (
    <div className="@container relative flex h-full w-full flex-col bg-[#120c0d]">
      <span aria-hidden className="flex h-[4.2cqw] shrink-0 items-center gap-[1cqw] border-b border-white/10 bg-[#1b1516] px-[2.4cqw]">
        <i className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-white/25" />
        <i className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-white/25" />
        <i className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-white/25" />
      </span>
      <span className="relative block min-h-0 flex-1 bg-gradient-to-br from-[#4a1a22] to-[#1a0a0d]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={versioned(CATEGORY_COVERS[s.category])}
          alt=""
          width={960}
          height={600}
          loading="eager"
          decoding="async"
          draggable={false}
          onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black via-black/75 to-transparent" />
        <span
          className="absolute inset-x-0 bottom-0 px-[5cqw] pb-[5.5cqw] text-center font-serif font-bold uppercase leading-[1.02] text-[#f4efe8] [text-shadow:0_2px_18px_rgba(0,0,0,0.9)]"
          style={{ fontSize: s.category.length > 9 ? "8.6cqw" : "10.5cqw" }}
        >
          {s.category}
        </span>
      </span>
    </div>
  );
}

export default function ScreenCollage() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div
      role="img"
      aria-label="Cuatro webs del catálogo CUVÉE: Asiático, Postres, Italiano y Café & Brunch"
      className="collage-size relative mx-auto aspect-[850/780]"
      style={{ perspective: "1600px", containerType: "inline-size" }}
    >
      {SHOTS.map((s, i) => {
        const w = +(s.w * GROW).toFixed(1);
        const isHover = hover === s.category;
        const dimmed = hover !== null && !isHover;
        const rz = isHover ? s.rz * 0.6 : s.rz; // se endereza un poco al elevarse
        return (
          <div
            key={s.category}
            onMouseEnter={() => setHover(s.category)}
            onMouseLeave={() => setHover(null)}
            className="float-card absolute"
            style={{
              left: `${s.cx}%`,
              top: `${s.cy}%`,
              width: `${w}%`,
              // Los márgenes en % se miden contra el ancho del contenedor: centran la tarjeta en (cx, cy).
              marginLeft: `${-w / 2}%`,
              marginTop: `${-(w * ASPECT) / 2}%`,
              aspectRatio: `${1 / ASPECT}`,
              zIndex: isHover ? 10 : s.z,
              animationDelay: `${i * -1.7}s`,
            }}
          >
            <div
              className="h-full w-full overflow-hidden rounded-[1.6cqw] border-2 border-[#e5323f] transition-all duration-500 ease-out"
              style={{
                transform: `rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${rz}deg) ${isHover ? "translateZ(60px) scale(1.04)" : ""}`,
                opacity: dimmed ? 0.9 : 1,
                filter: isHover ? "brightness(1.06)" : dimmed ? "brightness(0.92)" : "none",
                boxShadow: isHover
                  ? "0 40px 80px -12px rgba(0,0,0,.9), 0 0 70px 8px rgba(190,25,55,.4)"
                  : "0 30px 70px -14px rgba(0,0,0,.85), 0 0 40px 2px rgba(190,25,55,.25)",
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
