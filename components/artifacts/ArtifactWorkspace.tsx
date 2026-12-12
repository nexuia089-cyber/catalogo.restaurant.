"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, LayoutGrid, Monitor, Plus, Rows3, Smartphone, Tablet } from "lucide-react";
import { ARTIFACT_GROUPS, artifactGroupHref, type ArtifactBlock, type ArtifactGroup } from "@/lib/artifacts";
import { versioned } from "@/lib/assets";
import { JUEGOS, PALETAS } from "@/lib/paletas";
import SketchView from "./SketchView";

/**
 * Espacio de una categoría de Artefactos: lienzo modular donde se prueban sus bloques.
 * - Vista: lienzo (un bloque por fila, a lo ancho) o galería (dos columnas).
 * - Dispositivo: escritorio, tableta o móvil (cambia el ancho y la proporción del marco).
 * Los bloques salen de lib/artifacts.ts; el hueco final indica dónde entra el siguiente.
 */

type Device = "escritorio" | "tableta" | "movil";
const DEVICES: { id: Device; label: string; Icon: typeof Monitor; frame: string; ratio: string }[] = [
  { id: "escritorio", label: "Escritorio", Icon: Monitor, frame: "w-full max-w-[880px]", ratio: "aspect-[16/10]" },
  { id: "tableta", label: "Tableta", Icon: Tablet, frame: "w-full max-w-[680px]", ratio: "aspect-[4/3]" },
  { id: "movil", label: "Móvil", Icon: Smartphone, frame: "w-full max-w-[320px]", ratio: "aspect-[9/16]" },
];

const pill = (on: boolean) =>
  `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] transition md:text-[13px] ${
    on ? "border-[#e5323f] bg-[#e5323f]/15 text-[#f4efe8]" : "border-white/12 text-[#b9b0a4] hover:border-white/25 hover:text-[#f4efe8]"
  }`;

/** Un bloque del espacio con su propia vista (escritorio, tableta o móvil). */
function BlockCard({ b }: { b: ArtifactBlock }) {
  const [device, setDevice] = useState<Device>("escritorio");
  // En pantallas pequeñas la vista de escritorio queda diminuta: se empieza en la vista móvil.
  useEffect(() => {
    if (window.matchMedia?.("(max-width: 640px)").matches) setDevice("movil");
  }, []);
  const dev = DEVICES.find((d) => d.id === device) ?? DEVICES[0];

  // Paleta de color (solo bloques con `paletas`): se envía a la demo sin recargarla y se sincroniza si se cambia dentro.
  const [paleta, setPaleta] = useState(PALETAS[0].id);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const pal = PALETAS.find((x) => x.id === paleta) ?? PALETAS[0];
  useEffect(() => {
    if (!b.paletas) return;
    const onMsg = (e: MessageEvent) => {
      const d = e.data as { type?: string; id?: string } | null;
      if (e.source !== frameRef.current?.contentWindow || d?.type !== "cuvee-paleta" || !d.id) return;
      if (PALETAS.some((x) => x.id === d.id)) setPaleta(d.id);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [b.paletas]);
  const elegir = (id: string) => {
    setPaleta(id);
    frameRef.current?.contentWindow?.postMessage({ type: "cuvee-paleta", id }, "*");
  };
  // La primera carga del iframe usa la paleta elegida en la URL; los cambios posteriores van por mensaje.
  const [srcPaleta] = useState(() => paleta);
  const conPaleta = (href: string, id: string) => (b.paletas ? `${href}${href.includes("?") ? "&" : "?"}paleta=${id}` : href);

  return (
    <article
      id={`bloque-${b.letter.toLowerCase()}`}
      className="scroll-mt-8 rounded-[16px] border border-white/10 bg-[rgba(20,14,15,0.85)] p-3 transition duration-300 target:border-[#e5323f]/70 target:shadow-[0_0_0_1px_rgba(229,50,63,0.3),0_0_40px_-6px_rgba(229,50,63,0.35)] hover:border-white/20 md:p-5"
    >
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e5323f] text-[13px] font-bold text-[#f4efe8]">{b.letter}</span>
        <h2 className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-[#f4efe8] md:text-[17px]">{b.title}</h2>
        <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#b9b0a4]">Variante {b.variant}</span>
        {b.desc && <p className="w-full pl-10 text-[13px] text-[#b9b0a4]">{b.desc}</p>}
      </header>

      {/* Vista de este bloque: escritorio, tableta o móvil, justo antes de la vitrina */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
        <div role="group" aria-label={`Vista de ${b.title}`} className="flex gap-1.5">
          {DEVICES.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-label={label} aria-pressed={device === id} onClick={() => setDevice(id)} className={pill(device === id)}>
              <Icon size={14} aria-hidden /> <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
        {b.href && (
          <a href={conPaleta(encodeURI(versioned(b.href)), paleta)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-[13px] text-[#e5323f] transition hover:text-[#f4efe8]">
            <span className="hidden sm:inline">Abrir a pantalla completa</span><span className="sm:hidden">Abrir</span> <ExternalLink size={13} />
          </a>
        )}
      </div>

      {b.paletas && (
        <div className="mt-3 flex flex-col gap-2">
          {JUEGOS.map(({ juego, label }) => (
            <div key={juego} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="w-[132px] shrink-0 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-white/40">{label}</span>
              <div role="group" aria-label={`Paletas ${label.toLowerCase()} de ${b.title}`} className="flex items-center gap-2">
                {PALETAS.filter((x) => x.juego === juego).map((x) => {
                  const segundo = x.s ?? x.bg;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      aria-pressed={paleta === x.id}
                      aria-label={`${x.nombre} (${x.p} · ${segundo})`}
                      title={x.nombre}
                      onClick={() => elegir(x.id)}
                      style={{ background: `linear-gradient(135deg, ${x.p} 0 50%, ${segundo} 50% 100%)`, ...(paleta === x.id ? { boxShadow: `inset 0 0 0 1px rgba(255,255,255,.28), 0 0 0 2px #140e0f, 0 0 0 3.5px ${x.p}` } : {}) }}
                      className="h-6 w-6 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] transition duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
                    />
                  );
                })}
              </div>
              {pal.juego === juego && (
                <span className="text-[12px] uppercase tracking-[0.18em] text-[#b9b0a4]">
                  {pal.nombre} <span className="normal-case tracking-normal text-white/35">· {pal.p} / {pal.s ?? pal.bg}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Marco del dispositivo */}
      <div className="mt-3 flex justify-center rounded-[12px] border border-white/[0.06] bg-black/30 p-3 md:p-6">
        <div className={`${dev.frame} overflow-hidden rounded-[10px] border border-white/12 bg-[#0d0a0b] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition-[max-width] duration-500`}>
          <div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-[#1b1516] px-3">
            <i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <div className={`relative ${dev.ratio}`}>
            <div className="absolute inset-0">
              {b.href ? (
                <iframe ref={frameRef} src={conPaleta(encodeURI(versioned(b.href)), srcPaleta)} onLoad={() => b.paletas && frameRef.current?.contentWindow?.postMessage({ type: "cuvee-paleta", id: paleta }, "*")} title={b.title} loading="lazy" className="h-full w-full border-0 bg-[#0b0708]" />
              ) : (
                <SketchView kind={b.sketch} />
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ArtifactWorkspace({ group }: { group: ArtifactGroup }) {
  const [layout, setLayout] = useState<"lienzo" | "galeria">("lienzo");

  const i = ARTIFACT_GROUPS.findIndex((g) => g.id === group.id);
  const prev = ARTIFACT_GROUPS[(i - 1 + ARTIFACT_GROUPS.length) % ARTIFACT_GROUPS.length];
  const next = ARTIFACT_GROUPS[(i + 1) % ARTIFACT_GROUPS.length];
  const [first, ...rest] = group.label.split(" ");
  const nextVariant = String.fromCharCode((group.items.at(-1)?.variant.charCodeAt(0) ?? 64) + 1);

  return (
    <section className="px-5 pb-[clamp(4rem,10dvh,7rem)] pt-8 md:px-14 md:pt-10">
      <div className="mx-auto max-w-[1240px]">
        {/* Migas */}
        <nav aria-label="Ruta" className="flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-[#b9b0a4] md:text-[13px]">
          <Link href="/catalogo" className="transition hover:text-[#f4efe8]">Catálogo</Link>
          <span className="text-[#e5323f]">/</span>
          <Link href="/catalogo#artefactos" className="transition hover:text-[#f4efe8]">Artefactos</Link>
          <span className="text-[#e5323f]">/</span>
          <span className="text-[#f4efe8]">{group.tab}</span>
        </nav>

        {/* Encabezado */}
        <header className="mt-8 text-center md:mt-10">
          <p className="text-[clamp(11px,1vw,14px)] font-semibold uppercase tracking-[0.2em] text-[#e5323f]">Espacio de artefactos</p>
          <h1 className="mt-3 cat-serif text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.05] text-[#f4efe8]">
            <em className="text-[#e5323f]">{first}</em> {rest.join(" ")}
          </h1>
          <p className="mx-auto mt-4 max-w-[40rem] text-balance text-[clamp(15px,1.25vw,19px)] leading-snug text-[#cfc7bc]">{group.intro}</p>
        </header>

        {/* Otras categorías */}
        <div className="mt-8 border-b border-white/10">
          <div className="-mb-px flex gap-1 overflow-x-auto pb-px [scrollbar-width:none] md:justify-center">
            {ARTIFACT_GROUPS.map((g) => {
              const on = g.id === group.id;
              return (
                <Link
                  key={g.id}
                  href={artifactGroupHref(g.id)}
                  aria-current={on ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-t-[8px] border px-3.5 py-2.5 text-[13px] transition md:px-4 md:text-sm ${
                    on
                      ? "border-white/15 border-b-[#e5323f] bg-white/[0.05] text-[#f4efe8] shadow-[inset_0_-2px_0_#e5323f]"
                      : "border-transparent text-[#b9b0a4] hover:text-[#f4efe8]"
                  }`}
                >
                  [ {g.tab} ]
                </Link>
              );
            })}
          </div>
        </div>

        {/* Barra de herramientas del lienzo */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-[#b9b0a4]">
            <b className="font-semibold text-[#f4efe8]">{group.items.length}</b> bloques · contenido de ejemplo
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Vista" className="flex gap-1.5">
              <button type="button" aria-label="Lienzo" aria-pressed={layout === "lienzo"} onClick={() => setLayout("lienzo")} className={pill(layout === "lienzo")}>
                <Rows3 size={14} aria-hidden /> <span className="hidden sm:inline">Lienzo</span>
              </button>
              <button type="button" aria-label="Galería" aria-pressed={layout === "galeria"} onClick={() => setLayout("galeria")} className={pill(layout === "galeria")}>
                <LayoutGrid size={14} aria-hidden /> <span className="hidden sm:inline">Galería</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bloques */}
        <div className={`mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 ${layout === "galeria" ? "md:grid-cols-[repeat(2,minmax(0,1fr))]" : ""}`}>
          {group.items.map((b) => <BlockCard key={b.letter} b={b} />)}

          {/* Hueco para el siguiente bloque */}
          <div className="grid min-h-[180px] place-items-center rounded-[16px] border border-dashed border-white/15 bg-white/[0.015] p-6 text-center">
            <div>
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-[#e5323f]/60 text-[#e5323f]"><Plus size={18} /></span>
              <p className="mt-3 text-[14px] text-[#f4efe8]">Espacio libre · Variante {nextVariant}</p>
              <p className="mt-1 text-[13px] text-[#b9b0a4]">Aquí entra la próxima variante de {group.tab.toLowerCase()}.</p>
            </div>
          </div>
        </div>

        {/* Navegación entre categorías */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[14px]">
          <Link href={artifactGroupHref(prev.id)} className="group inline-flex items-center gap-2 text-[#b9b0a4] transition hover:text-[#f4efe8]">
            <ArrowLeft size={15} className="text-[#e5323f] transition group-hover:-translate-x-0.5" /> {prev.tab}
          </Link>
          <Link href="/catalogo#artefactos" className="rounded-full border border-[#e5323f] px-5 py-2 text-[#e5323f] transition hover:bg-[#e5323f] hover:text-[#f4efe8]">
            Todos los artefactos
          </Link>
          <Link href={artifactGroupHref(next.id)} className="group inline-flex items-center gap-2 text-[#b9b0a4] transition hover:text-[#f4efe8]">
            {next.tab} <ArrowRight size={15} className="text-[#e5323f] transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
