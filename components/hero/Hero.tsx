"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteNav from "../SiteNav";
import ScreenCollage from "./ScreenCollage";
import Seal from "./Seal";

const DESC =
  "Webs exclusivas y listas para usar para restaurantes. Menú digital, reservas y mapa incluidos. Cada diseño se vende una sola vez: el que elijas será solo tuyo.";

export default function Hero() {
  // Estado del carrusel (2 puntos): alterna solo cada 4,5 s y también con clic.
  const [slide, setSlide] = useState<0 | 1>(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s === 0 ? 1 : 0)), 4500);
    return () => clearInterval(t);
  }, [slide]);

  // Móvil: la portada puede crecer. Escritorio (lg): exactamente una pantalla (100dvh), sin scroll.
  return (
    <header className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#050304] lg:h-dvh">
      {/* Resplandor ambiental rubí, centrado tras el bloque de texto + pantallas */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[75vmax] w-[75vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(160,20,45,0.38),rgba(110,10,30,0.16)_55%,transparent)] blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75))]" />

      <SiteNav />

      <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-6 pb-24 pt-12 md:px-14 lg:min-h-0 lg:grid-cols-[1fr_1.1fr] lg:gap-8 lg:pb-16 lg:pt-2">
        {/* Columna izquierda */}
        <div className="relative z-10">
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-ruby">
            <span>00 / Cuvée Édition Unique</span>
            <span className="h-px w-16 bg-ruby/70 md:w-28" />
          </div>
          <h1 className="mt-6 font-serif text-[clamp(4rem,min(13vw,19dvh),10.5rem)] font-normal leading-[0.9] tracking-[-0.02em] text-cream">
            CUVÉE
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-cream/85 md:text-lg">{DESC}</p>

          <Link
            href="/catalogo"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-ruby-deep shadow-[0_10px_40px_-10px_rgba(240,230,210,0.35)] transition duration-300 hover:-translate-y-1 hover:opacity-90"
          >
            <span className="border-b border-ruby-deep pb-0.5 font-medium">Explorar catálogo</span>
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>

          {/* Indicador de carrusel: punto grande = activo */}
          <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Diapositivas">
            {([0, 1] as const).map((i) => (
              <button
                key={i}
                role="tab"
                aria-selected={slide === i}
                aria-label={`Diapositiva ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`rounded-full bg-white transition-all duration-500 ${slide === i ? "h-3 w-3 opacity-100" : "h-2 w-2 opacity-40"}`}
              />
            ))}
          </div>
        </div>

        {/* Columna derecha */}
        <div className="relative flex min-h-0 flex-col">
          <ScreenCollage activeRow={slide} />
          {/* El sello vive debajo del collage, alineado a la derecha: nunca se superpone a las fotos */}
          <div className="mt-4 flex justify-end pr-2 lg:mt-2">
            <Seal />
          </div>
        </div>
      </div>

      <Link
        href="/catalogo"
        className="absolute bottom-7 left-6 z-10 text-[11px] uppercase tracking-[0.28em] text-ruby transition hover:text-cream md:left-14"
      >
        Entrar al catálogo →
      </Link>
    </header>
  );
}
