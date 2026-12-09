"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CategoryPage, PageIcon } from "@/lib/catalog";
import { versioned } from "@/lib/assets";

/** Iconos de línea (24×24) de cada tarjeta. */
const ICONS: Record<PageIcon, React.ReactNode> = {
  flame: <><path d="M12 22c4 0 7-2.7 7-6.6 0-3.6-2.6-5.7-3.8-8.9-.3 2.2-1.3 3.4-2.6 4C13 7 11.4 4.3 9 2c.4 3.6-4 6.6-4 11.4C5 19.3 8 22 12 22Z" /><path d="M12 22c-1.7 0-3-1.2-3-3 0-2 1.6-3 2.2-4.6.9 1.2 3.8 2.3 3.8 4.6 0 1.8-1.3 3-3 3Z" /></>,
  fork: <path d="M7 3v7a2 2 0 0 0 4 0V3M9 10v11M17 21V3c-2.2 1-3.5 3.6-3.5 7.5 0 1.4.9 2.5 2.2 2.5H17" />,
  pizza: <><path d="M12 21 3.5 5.5C8.5 2.8 15.5 2.8 20.5 5.5L12 21Z" /><path d="M5 8.2c4.4-2 9.6-2 14 0" /><circle cx="10" cy="10.5" r="1" /><circle cx="14" cy="12" r="1" /><circle cx="12" cy="15.5" r="1" /></>,
  bowl: <><path d="M3 11h18a9 9 0 0 1-18 0ZM9 20h6" /><path d="m14 7 6-5M11 7l7-6" /></>,
  chopsticks: <><path d="M4 21 17 3M8 21 21 6" /><path d="M3 15c3-1 6 0 8 2" /></>,
  berry: <><path d="M12 7c4.5 0 7.5 2.6 7.5 6 0 4.2-4 8-7.5 8s-7.5-3.8-7.5-8c0-3.4 3-6 7.5-6Z" /><path d="M12 7c-1-2.2-3-3-5-3 .8 1.6 2.6 3 5 3Zm0 0c1-2.2 3-3 5-3-.8 1.6-2.6 3-5 3Z" /><path d="M9 12h.01M15 12h.01M12 15h.01M10 18h.01M14 18h.01" /></>,
  cone: <><path d="M7 11h10l-5 11-5-11Z" /><path d="M6.5 11a5.5 5.5 0 1 1 11 0" /><path d="M9 14.5l4.5 2M10.5 18l2.5 1" /></>,
  cup: <><path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9Z" /><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5" /><path d="M8 2.5c-.8 1 .8 2 0 3.2M12 2.5c-.8 1 .8 2 0 3.2" /></>,
  croissant: <><path d="M4.5 16.5C3 12 6 6 12 6s9 6 7.5 10.5c-1.6-1-3.4-1.4-5-1.2L12 18l-2.5-2.7c-1.6-.2-3.4.2-5 1.2Z" /><path d="M9.5 15.3 8.5 7.5M14.5 15.3l1-7.8" /></>,
  knife: <><path d="M3 21 15.5 8.5" /><path d="M14 10 19.5 4.5c1.5 1.5 1.5 4-.3 5.8L16 13.5" /><path d="M6 15l3 3" /></>,
};

/** Nombre de la captura de portada de cada página: "/webs/postres/cuvee-postres.html" → "cuvee-postres". */
function previewSlug(href: string) {
  return href.replace(/^\/webs\/[^/]+\//, "").replace(/\.html$/, "").replace(/^\//, "");
}

/**
 * Miniatura ligera: una captura estática (960×600, JPEG) de la portada de la web.
 * La web real (public/webs/...) solo se abre al tocar la tarjeta, así nunca hay varias páginas vivas a la vez.
 */
function Screen({ href, alt, priority }: { href: string; alt: string; priority: boolean }) {
  const img = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  // Si la imagen ya estaba en caché, puede cargar antes de que React escuche onLoad.
  useEffect(() => {
    const el = img.current;
    if (!el) return;
    if (el.complete) setReady(true);
  }, []);
  return (
    <div className={`cat-screen${ready ? " is-live" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        src={versioned(`/images/previews/${previewSlug(href)}.jpg`)}
        alt={alt}
        width={960}
        height={600}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
      />
    </div>
  );
}

/** Vista interna de una categoría: barra con ruta CUVÉE / Categoría y cuadrícula de 2 columnas con las webs. */
export default function CategoryView({ name, pages }: { name: string; pages: CategoryPage[] }) {
  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-3.5 border-b border-cream/[0.07] bg-[rgba(5,3,4,0.94)] px-[clamp(16px,4vw,56px)] py-[22px] min-[761px]:bg-[rgba(5,3,4,0.86)] min-[761px]:backdrop-blur-[10px]">
        <nav aria-label="Ruta" className="flex items-baseline gap-3.5 whitespace-nowrap font-serif text-[clamp(22px,2.6vw,30px)] leading-none">
          <Link href="/catalogo" aria-label="CUVÉE, volver al catálogo" className="tracking-[0.12em] text-ruby transition-colors hover:text-ruby-bright">
            CUVÉE
          </Link>
          <span aria-hidden className="text-cream/35">/</span>
          <h1 className="overflow-hidden text-ellipsis text-cream">{name}</h1>
        </nav>
      </header>

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-[clamp(20px,2.6vw,40px)] gap-y-[clamp(40px,4vw,64px)] px-[clamp(16px,4vw,56px)] pb-24 pt-[clamp(24px,4vw,48px)] min-[761px]:grid-cols-2">
        {pages.map((p, i) => (
          <a key={p.href} href={versioned(p.href)} aria-label={`${p.name}: ${p.desc}`} data-cursor className="group block min-w-0 outline-none">
            <div className="relative rounded-[clamp(18px,2.4vw,34px)] border border-transparent bg-[#0f0a0b] p-[clamp(14px,3.4%,44px)] transition-colors duration-300 group-hover:border-ruby-bright group-focus-visible:border-ruby-bright">
              <Screen href={p.href} alt={`Portada de ${p.name}`} priority={i < 2} />
            </div>
            <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5">
              <span aria-hidden className="grid h-[52px] w-[52px] place-items-center rounded-[14px] border border-ruby/40 bg-[#170d0f] text-ruby-bright">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
                  {ICONS[p.icon]}
                </svg>
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-serif text-[clamp(20px,1.9vw,26px)] leading-tight text-cream">{p.name}</h2>
                <p className="mt-[3px] truncate text-[15px] text-[#a89f92]">{p.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </main>
    </>
  );
}
