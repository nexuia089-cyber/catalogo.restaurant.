"use client";

import { useEffect, useState } from "react";
import CategoryCarousel from "./CategoryCarousel";
import RestoreButton from "./RestoreButton";

const KEY = "carousel-index";

/**
 * Vista del catálogo: una sola pantalla fija (sin scroll).
 * Encabezado centrado + carrusel infinito de categorías + botón discreto de restaurar (demo).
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

      <div className="pb-3 text-center">
        <RestoreButton />
      </div>
    </section>
  );
}
