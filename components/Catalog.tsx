"use client";

import { useEffect, useState } from "react";
import CategoryCarousel from "./CategoryCarousel";
import { Info, Play } from "lucide-react";
import { CATEGORIES, CATEGORY_DEMOS } from "@/lib/catalog";
import { versioned } from "@/lib/assets";

const KEY = "carousel-index";

/** Rubí/rosa cálido para los destacados de transformación y oro/ámbar sutil para la estructura o el estilo. */
const ROSE = "font-semibold text-[#f0646f]";
const AMBER = "text-[#e3b66b]";

/**
 * Vista del catálogo: una sola pantalla fija (sin scroll).
 * Encabezado centrado + carrusel infinito de plantillas web (ventanas de navegador) + botón de demo + aviso de personalización.
 */
export default function Catalog() {
  const [active, setActive] = useState(0);

  // Recuerda la categoría centrada al volver desde una categoría o una demo
  useEffect(() => {
    const saved = Number(sessionStorage.getItem(KEY));
    if (Number.isFinite(saved)) setActive(saved);
  }, []);
  const change = (i: number) => {
    setActive(i);
    sessionStorage.setItem(KEY, String(i));
  };

  const n = CATEGORIES.length;
  const current = CATEGORIES[((active % n) + n) % n];
  const demo = CATEGORY_DEMOS[current];

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="px-5 pt-[clamp(0.5rem,2.6dvh,2rem)] text-center">
        <p className="text-[clamp(10px,0.9vw,13px)] font-semibold uppercase tracking-[0.28em] text-[#e8606b]/90">
          Diseño web para restaurantes · Explora por ambiente
        </p>
        <h1 className="mt-[clamp(4px,1dvh,12px)] cat-serif text-[clamp(32px,min(4.4vw,6.6dvh),64px)] font-semibold leading-[1.05] text-[#f4efe8]">
          Catálogo de <em className="text-[#e5323f]">webs</em>
        </h1>
        <p className="mx-auto mt-[clamp(6px,1.2dvh,14px)] max-w-[62rem] text-balance text-[clamp(13px,1.08vw,18px)] leading-snug text-[#cfc7bc]">
          Un punto de partida visual, <span className={ROSE}>100% transformable</span>. Nuestros diseños son solo muestras de referencia: si te gusta la{" "}
          <span className={AMBER}>estructura o el estilo</span> de cualquier modelo, <span className={ROSE}>lo adaptamos por completo</span> a la cocina, identidad y personalidad de tu restaurante.{" "}
          <span className={ROSE}>Tú eliges la base; nosotros la hacemos tuya</span>.
        </p>
      </div>

      {/* El carrusel ocupa el espacio restante y queda centrado en él */}
      <div className="flex min-h-0 flex-1 items-center">
        <div className="w-full">
          <CategoryCarousel active={active} onChange={change} />
          <div className="mt-[clamp(2px,0.6dvh,8px)] flex justify-center">
            <a
              href={versioned(demo.href)}
              data-cursor
              aria-label={`Probar demo en vivo de ${current}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#e5323f] bg-[#e5323f] px-[clamp(16px,1.8vw,26px)] py-[clamp(8px,1.1dvh,12px)] text-[clamp(11px,0.9vw,13px)] font-semibold uppercase tracking-[0.2em] text-[#fff7f2] shadow-[0_10px_30px_-10px_rgba(229,50,63,0.8)] transition hover:bg-[#c8212f]"
            >
              <Play size={14} aria-hidden className="fill-current" />
              Probar demo en vivo
            </a>
          </div>
        </div>
      </div>

      <p role="note" className="mx-auto mb-[clamp(8px,1.8dvh,18px)] mt-[clamp(6px,1.2dvh,12px)] flex w-[min(92vw,56rem)] items-start gap-3 rounded-2xl border border-white/10 bg-[rgba(20,14,15,0.8)] px-[clamp(12px,1.8vw,22px)] py-[clamp(8px,1.2dvh,14px)] text-left text-[clamp(12px,1vw,15px)] leading-normal text-[#b9b0a4] backdrop-blur-sm">
        <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-[#e5323f]" />
        <span>
          Elige la base que más te guste:{" "}
          <span className="text-[#f0646f]">reestructuramos, cambiamos colores, tipografías, fotos, carta y secciones a tu medida</span> para que se adapte exactamente a tu local.
        </span>
      </p>
    </section>
  );
}
