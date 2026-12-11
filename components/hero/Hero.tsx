import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteNav from "../SiteNav";
import HeroParticles from "./HeroParticles";
import ScreenCollage from "./ScreenCollage";
import Seal from "./Seal";

export default function Hero() {
  // Móvil: la portada puede crecer. Escritorio (lg): exactamente una pantalla (100dvh), sin scroll.
  return (
    <header className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#050304] lg:h-dvh">
      {/* Iluminación: resplandor rubí central que respira + uno secundario abajo a la izquierda */}
      <div aria-hidden className="hero-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[82vmax] w-[82vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(170,22,48,0.52),rgba(120,12,32,0.24)_50%,rgba(70,6,18,0.08)_75%,transparent)] blur-[64px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-[22vmax] -left-[12vmax] -z-10 h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(closest-side,rgba(140,14,38,0.42),rgba(90,8,24,0.14)_60%,transparent)] blur-[70px]" />
      <HeroParticles />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.72))]" />

      <SiteNav artifacts={false} />

      <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-6 pb-[88px] pt-12 md:px-14 lg:min-h-0 lg:grid-cols-[0.82fr_1.3fr] lg:gap-0 lg:pb-10 lg:pt-0">
        {/* Columna izquierda */}
        <div className="relative z-10 lg:pr-6">
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-ruby">
            <span>00 / Cuvée Édition Unique</span>
            <span className="h-px w-16 bg-ruby/70 md:w-28" />
          </div>
          {/* Tipografía dinámica: V en cursiva rubí con brillo, É en contorno */}
          <h1 aria-label="CUVÉE" className="mt-6 font-serif text-[clamp(4rem,min(13vw,20dvh),10.5rem)] font-normal leading-[0.9] tracking-[-0.02em] text-cream">
            <span aria-hidden>
              CU<span className="big-v">V</span><span className="big-e">É</span>E
            </span>
          </h1>
          <p className="mt-[clamp(1.25rem,4dvh,2.5rem)] max-w-[30rem] text-[17px] leading-[1.7] text-cream/80 lg:text-xl">
            Un catálogo de <em className="font-serif text-[1.12em] italic leading-none tracking-[0.01em] text-cream">webs exclusivas</em> y listas para usar en restaurantes, personalizables con{" "}
            <b className="font-semibold text-cream">carta, reservas, mapas y plantillas</b>, entre más funciones. Cada diseño es único y{" "}
            <strong className="whitespace-nowrap font-semibold text-ruby-bright">100 % tuyo</strong>.
          </p>

          <Link
            href="/catalogo"
            className="group mt-[clamp(1.5rem,5dvh,3rem)] inline-flex items-center gap-2 rounded-full bg-cream px-9 py-4.5 text-ruby-deep shadow-[0_10px_40px_-10px_rgba(240,230,210,0.35)] transition duration-300 hover:-translate-y-1 hover:opacity-90"
          >
            <span className="border-b border-ruby-deep pb-0.5 font-medium">Explorar catálogo</span>
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Columna derecha: el conjunto (portadas + sello) sube un poco respecto al centro */}
        <div className="relative flex min-h-0 flex-col lg:-translate-y-3">
          <ScreenCollage />
          {/* Sello más grande, bajo el collage y alineado a la derecha */}
          <div className="relative z-[4] mt-1 flex justify-end pr-2 lg:-mt-10 lg:pr-4">
            <Seal />
          </div>
        </div>
      </div>

      {/* Botón rojo inferior izquierdo */}
      <Link
        href="/catalogo"
        className="absolute bottom-5 left-6 z-20 inline-flex items-center gap-2 rounded-full bg-ruby px-[18px] py-[9px] text-xs font-semibold uppercase tracking-[0.16em] text-cream shadow-[0_8px_28px_-8px_rgba(179,32,58,0.75),inset_0_0_0_1px_rgba(232,64,95,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-ruby-bright md:bottom-6 md:left-14"
      >
        Ver catálogo
        <ArrowRight size={13} strokeWidth={2.2} />
      </Link>
    </header>
  );
}
