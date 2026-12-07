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
      <div className="px-6 pt-[clamp(0.5rem,3dvh,2.5rem)] text-center">
        <h1 className="font-serif text-4xl text-cream md:text-5xl">Catálogo exclusivo</h1>
        <p className="mx-auto mt-3 max-w-xl text-balance text-stone-400">
          Elige una categoría para descubrir nuestras propuestas y definir el estilo de tu restaurante.
        </p>
      </div>

      {/* El carrusel ocupa el espacio restante y queda centrado en él */}
      <div className="flex min-h-0 flex-1 items-center">
        <div className="w-full">
          <CategoryCarousel active={active} onChange={change} />
        </div>
      </div>

      <p role="note" className="mx-auto flex max-w-[46rem] items-start justify-center gap-2.5 px-6 pb-3.5 text-left text-[13px] leading-normal text-[#a89f92]">
        <Info size={16} aria-hidden className="mt-0.5 shrink-0 text-ruby-bright" />
        <span>
          <b className="font-medium text-cream">Todo el contenido mostrado es de ejemplo.</b> Cada página se adapta por completo a cada restaurante: nombre, carta, fotos, precios, horarios y contacto.
        </span>
      </p>
    </section>
  );
}
