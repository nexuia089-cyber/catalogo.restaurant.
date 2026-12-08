"use client";

import { useEffect, useState } from "react";
import CategoryCarousel from "./CategoryCarousel";
import { Info } from "lucide-react";

const KEY = "carousel-index";

/**
 * Vista del catálogo: una sola pantalla fija (sin scroll).
 * Encabezado centrado + carrusel infinito de categorías + aviso de contenido de ejemplo.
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

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <div className="px-6 pt-[clamp(0.5rem,3dvh,2.25rem)] text-center">
        <p className="text-[clamp(11px,1vw,14px)] font-semibold uppercase tracking-[0.2em] text-[#e5323f]">
          Diseño web para restaurantes · Explora por ambiente
        </p>
        <h1 className="mt-[clamp(6px,1.2dvh,14px)] cat-serif text-[clamp(34px,min(4.6vw,7dvh),68px)] font-semibold leading-[1.05] text-[#f4efe8]">
          Catálogo de <em className="text-[#e5323f]">webs</em>
        </h1>
        <p className="mx-auto mt-[clamp(6px,1.4dvh,16px)] max-w-[72rem] text-balance text-[clamp(15px,1.25vw,20px)] leading-snug text-[#cfc7bc]">
          Las categorías son solo una <span className="text-[#e5323f]">guía visual</span>: cualquier diseño web se adapta por completo a tu restaurante, sea cual sea tu cocina.
        </p>
      </div>

      {/* El carrusel ocupa el espacio restante y queda centrado en él */}
      <div className="flex min-h-0 flex-1 items-center">
        <div className="w-full">
          <CategoryCarousel active={active} onChange={change} />
        </div>
      </div>

      <p role="note" className="mx-auto mb-[clamp(8px,2dvh,20px)] flex w-[min(92vw,58rem)] items-start gap-3 rounded-2xl border border-white/10 bg-[rgba(20,14,15,0.85)] px-[clamp(14px,2vw,24px)] py-[clamp(10px,1.4dvh,16px)] text-left text-[clamp(13px,1.05vw,16px)] leading-normal text-[#b9b0a4]">
        <Info size={18} aria-hidden className="mt-0.5 shrink-0 text-[#e5323f]" />
        <span>
          <b className="font-semibold text-[#f4efe8]">Todo el contenido mostrado es de ejemplo.</b> Cada página se adapta por completo a cada restaurante: nombre, carta, fotos, precios, horarios y contacto.
        </span>
      </p>
    </section>
  );
}
