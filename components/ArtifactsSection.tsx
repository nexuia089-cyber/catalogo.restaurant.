"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTIFACT_GROUPS, artifactGroupHref, type ArtifactBlock, type GroupId } from "@/lib/artifacts";
import SketchView from "./artifacts/SketchView";
import { versioned } from "@/lib/assets";

/**
 * Sección "Artefactos & Componentes" (bajo el carrusel de categorías en /catalogo).
 * Cada categoría y cada tarjeta abren el espacio de su categoría (/catalogo/artefactos/<slug>).
 * Los bloques salen de lib/artifacts.ts.
 */

type Filter = "todos" | GroupId;
const TABS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos los artefactos" },
  ...ARTIFACT_GROUPS.map((g) => ({ id: g.id as Filter, label: g.tab })),
];

function ArtifactCard({ item, href }: { item: ArtifactBlock; href: string }) {
  return (
    <Link
      href={href}
      data-cursor
      aria-label={`Abrir ${item.title}`}
      className="art-card group flex min-w-0 flex-col gap-3 rounded-[14px] border border-white/10 bg-[rgba(20,14,15,0.85)] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#e5323f]/60 hover:shadow-[0_0_0_1px_rgba(229,50,63,0.25),0_18px_40px_-18px_rgba(229,50,63,0.45)] md:p-4"
    >
      <span className="flex min-h-[2.6rem] items-center gap-2.5">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e5323f] text-[12px] font-bold text-[#f4efe8]">{item.letter}</span>
        <span className="min-w-0 flex-1 text-[14px] font-medium leading-snug text-[#f4efe8] [overflow-wrap:anywhere] md:text-[15px]">{item.title}</span>
        <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#b9b0a4]">Variante {item.variant}</span>
      </span>
      <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] border border-white/10 bg-[#0d0a0b]">
        {item.preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={versioned(item.preview)} alt="" width={960} height={600} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <SketchView kind={item.sketch} />
        )}
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#f4efe8] opacity-0 transition group-hover:opacity-100">
          Abrir <ArrowRight size={11} />
        </span>
      </span>
    </Link>
  );
}

export default function ArtifactsSection() {
  const [filter, setFilter] = useState<Filter>("todos");
  const ref = useRef<HTMLElement>(null);

  // Aparición suave al entrar en pantalla (fundido + subida)
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const visible = filter === "todos" ? ARTIFACT_GROUPS : ARTIFACT_GROUPS.filter((g) => g.id === filter);

  return (
    <section id="artefactos" ref={ref} aria-labelledby="artefactos-title" className="relative scroll-mt-6 border-t border-white/[0.06] px-5 pb-[clamp(4rem,10dvh,7rem)] pt-[clamp(4rem,12dvh,8rem)] md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="reveal text-center">
          <p className="text-[clamp(11px,1vw,14px)] font-semibold uppercase tracking-[0.2em] text-[#e5323f]">Construye a tu manera</p>
          <h2 id="artefactos-title" className="mt-3 cat-serif text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.05] text-[#f4efe8]">
            <em className="text-[#e5323f]">Artefactos</em> &amp; Componentes
          </h2>
          <p className="mx-auto mt-4 max-w-[44rem] text-balance text-[clamp(15px,1.25vw,19px)] leading-snug text-[#cfc7bc]">
            Explora y combina bloques prediseñados para crear tu web a medida: elige cómo presentar tu portada, tu carta, tus horarios y redes, las reservas y las reseñas.
          </p>
        </div>

        {/* Pestañas de filtro */}
        <div className="reveal mt-[clamp(2rem,5dvh,3rem)] border-b border-white/10">
          <div role="tablist" aria-label="Filtrar artefactos" className="-mb-px flex gap-1 overflow-x-auto pb-px [scrollbar-width:none] md:justify-center">
            {TABS.map((t) => {
              const on = filter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(t.id)}
                  className={`shrink-0 whitespace-nowrap rounded-t-[8px] border px-3.5 py-2.5 text-[13px] transition md:px-4 md:text-sm ${
                    on
                      ? "border-white/15 border-b-[#e5323f] bg-white/[0.05] text-[#f4efe8] shadow-[inset_0_-2px_0_#e5323f]"
                      : "border-transparent text-[#b9b0a4] hover:text-[#f4efe8]"
                  }`}
                >
                  [ {t.label} ]
                </button>
              );
            })}
          </div>
        </div>

        {/* Grupos: cada categoría es una fila editorial. Encabezado (número, título serif, introducción y enlace) a la izquierda en escritorio y encima en móvil; bloques a la derecha. */}
        <div key={filter} className="mt-[clamp(2.5rem,6dvh,4rem)] flex flex-col gap-[clamp(3rem,8dvh,5.5rem)]">
          {visible.map((g) => {
            const href = artifactGroupHref(g.id);
            const num = String(ARTIFACT_GROUPS.indexOf(g) + 1).padStart(2, "0");
            return (
              <div key={g.id} className="reveal grid grid-cols-[minmax(0,1fr)] gap-6 border-t border-white/10 pt-6 md:pt-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14">
                <header className="flex flex-col">
                  <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] md:text-[12px]">
                    <span className="text-[#e5323f]">{num}</span>
                    <span aria-hidden className="h-px w-8 bg-[#e5323f]/60" />
                    <span className="text-[#8f877c]">{g.items.length} bloques</span>
                  </p>
                  <h3 className="mt-3 text-balance cat-serif text-[clamp(28px,2.6vw,38px)] font-semibold leading-[1.08] tracking-[-0.005em] text-[#f4efe8]">
                    <Link href={href} data-cursor className="transition hover:text-[#e5323f]">{g.label}</Link>
                  </h3>
                  <p className="mt-3 max-w-[30rem] text-[14px] leading-relaxed text-[#b9b0a4] md:text-[15px]">{g.intro}</p>
                  <Link href={href} data-cursor className="group mt-4 inline-flex w-fit items-center gap-1.5 border-b border-[#e5323f]/40 pb-0.5 text-[13px] text-[#f4efe8] transition hover:border-[#e5323f] md:mt-5">
                    Abrir espacio <ArrowRight size={13} className="text-[#e5323f] transition group-hover:translate-x-0.5" />
                  </Link>
                </header>
                <div className={`grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[repeat(2,minmax(0,1fr))] ${g.items.length === 3 ? "xl:grid-cols-[repeat(3,minmax(0,1fr))]" : ""} lg:gap-5`}>
                  {g.items.map((it) => <ArtifactCard key={it.letter} item={it} href={`${href}#bloque-${it.letter.toLowerCase()}`} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
