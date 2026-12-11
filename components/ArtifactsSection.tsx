"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sección "Artefactos & Componentes" (bajo el carrusel de categorías en /catalogo).
 * De momento es una estructura con marcadores: cada tarjeta muestra un esquema (wireframe)
 * del bloque y su variante, lista para rellenarse con capturas o demos reales.
 */

type GroupId = "portadas" | "menu" | "ubicacion" | "contacto";
type Sketch = "split" | "bold" | "cards" | "list" | "map" | "compact" | "form" | "footer";

interface Artifact {
  letter: string;
  title: string;
  variant: "A" | "B";
  sketch: Sketch;
}

interface Group {
  id: GroupId;
  label: string;
  tab: string;
  items: Artifact[];
}

const GROUPS: Group[] = [
  {
    id: "portadas", label: "Portadas (Hero)", tab: "Portadas (Hero)",
    items: [
      { letter: "A", title: "Portada · Minimalista / Foto dividida", variant: "A", sketch: "split" },
      { letter: "B", title: "Portada · Tipografía bold & vídeo", variant: "B", sketch: "bold" },
    ],
  },
  {
    id: "menu", label: "Menú & Carta", tab: "Menú & Carta",
    items: [
      { letter: "C", title: "Menú · Tarjetas visuales", variant: "A", sketch: "cards" },
      { letter: "D", title: "Menú · Lista clásica editorial", variant: "B", sketch: "list" },
    ],
  },
  {
    id: "ubicacion", label: "Ubicación & Horarios", tab: "Ubicación & Horarios",
    items: [
      { letter: "E", title: "Ubicación · Mapa expandido con datos", variant: "A", sketch: "map" },
      { letter: "F", title: "Horarios & mapa compacto", variant: "B", sketch: "compact" },
    ],
  },
  {
    id: "contacto", label: "Contacto & Redes sociales", tab: "Contacto & Redes",
    items: [
      { letter: "G", title: "Contacto · Reservas & redes", variant: "A", sketch: "form" },
      { letter: "H", title: "Pie de página / Enlaces rápidos", variant: "B", sketch: "footer" },
    ],
  },
];

type Filter = "todos" | GroupId;
const TABS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos los artefactos" },
  ...GROUPS.map((g) => ({ id: g.id as Filter, label: g.tab })),
];

/* ---------- Piezas del esquema (marcadores) ---------- */

const Line = ({ w = "100%", h = 6, strong = false }: { w?: string; h?: number; strong?: boolean }) => (
  <i className={`block rounded-full ${strong ? "bg-[#f4efe8]/55" : "bg-white/15"}`} style={{ width: w, height: h }} />
);
const Btn = ({ solid = false }: { solid?: boolean }) => (
  <i className={`block h-[14px] w-[46px] rounded-[4px] ${solid ? "bg-[#e5323f]/85" : "border border-white/30"}`} />
);
/** Bloque de imagen: degradado cálido con brillo, en lugar de foto real. */
const Img = ({ className = "" }: { className?: string }) => (
  <i className={`art-img block rounded-[6px] ${className}`} />
);
/** Bloque de mapa: rejilla fina con un marcador rojo. */
const MapBox = ({ className = "" }: { className?: string }) => (
  <span className={`art-map relative block rounded-[6px] ${className}`}>
    <i className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-full rotate-45 rounded-[50%_50%_0_50%] bg-[#e5323f] shadow-[0_0_14px_rgba(229,50,63,0.7)]" />
  </span>
);

function SketchView({ kind }: { kind: Sketch }) {
  switch (kind) {
    case "split":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <Img className="h-full" />
          <div className="flex flex-col justify-center gap-2">
            <Line w="80%" h={10} strong />
            <Line w="65%" h={10} strong />
            <Line w="90%" />
            <Line w="70%" />
            <div className="mt-1 flex gap-2"><Btn solid /><Btn /></div>
          </div>
        </div>
      );
    case "bold":
      return (
        <div className="relative h-full p-3">
          <Img className="absolute inset-3 opacity-70" />
          <div className="relative flex h-full flex-col items-center justify-center gap-2">
            <Line w="58%" h={18} strong />
            <Line w="32%" h={5} />
            <div className="mt-1 flex gap-2"><Btn solid /><Btn /></div>
          </div>
        </div>
      );
    case "cards":
      return (
        <div className="flex h-full flex-col gap-2.5 p-3">
          <div className="flex justify-center gap-3"><Line w="34px" h={5} strong /><Line w="34px" h={5} /><Line w="34px" h={5} /></div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-1.5">
                <Img className="flex-1" />
                <Line w="80%" h={5} strong />
                <Line w="60%" h={4} />
              </div>
            ))}
          </div>
        </div>
      );
    case "list":
      return (
        <div className="flex h-full flex-col gap-2.5 p-3">
          <div className="flex justify-center gap-3"><Line w="34px" h={5} strong /><Line w="34px" h={5} /><Line w="34px" h={5} /></div>
          <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex justify-between"><Line w="55%" h={5} strong /><Line w="16%" h={5} strong /></div>
                <Line w="80%" h={4} />
              </div>
            ))}
          </div>
          <div className="flex justify-center"><Btn solid /></div>
        </div>
      );
    case "map":
      return (
        <div className="grid h-full grid-cols-[1.1fr_1fr] gap-3 p-3">
          <MapBox className="h-full" />
          <div className="flex flex-col justify-center gap-2">
            <Line w="85%" h={9} strong />
            <Line w="55%" h={9} strong />
            <Line w="75%" />
            <Line w="50%" />
            <div className="mt-1"><Btn solid /></div>
          </div>
        </div>
      );
    case "compact":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <div className="flex flex-col justify-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-2.5">
            <Line w="50%" h={4} />
            <Line w="70%" h={9} strong />
            <Line w="40%" h={4} />
            <Line w="70%" h={9} strong />
            <Line w="85%" h={4} />
          </div>
          <div className="flex flex-col gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-2">
            <MapBox className="flex-1" />
            <div className="flex items-center justify-between"><Line w="40%" h={5} strong /><Btn solid /></div>
          </div>
        </div>
      );
    case "form":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <div className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-2.5">
            <Line w="60%" h={8} strong />
            {[0, 1, 2].map((i) => <i key={i} className="block h-[12px] rounded-[3px] border border-white/15 bg-black/30" />)}
            <i className="mt-auto block h-[14px] rounded-[4px] bg-[#e5323f]/85" />
          </div>
          <div className="flex flex-col justify-center gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-1.5">
                <i className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#e5323f]/70" />
                <div className="flex flex-1 flex-col gap-1"><Line w="60%" h={4} strong /><Line w="85%" h={3} /></div>
              </div>
            ))}
          </div>
        </div>
      );
    case "footer":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-3">
          <Line w="38%" h={11} strong />
          <i className="block h-[11px] w-[48%] rounded-full bg-[#e5323f]/75" />
          <div className="mt-1 flex w-full flex-col items-center gap-1.5"><Line w="30%" h={4} /><Line w="40%" h={4} /></div>
          <div className="mt-1 flex gap-2">{[0, 1, 2, 3].map((i) => <i key={i} className="h-4 w-4 rounded-full border border-white/25" />)}</div>
        </div>
      );
  }
}

/* ---------- Tarjeta ---------- */

function ArtifactCard({ item }: { item: Artifact }) {
  return (
    <article className="art-card group flex min-w-0 flex-col gap-3 rounded-[14px] border border-white/10 bg-[rgba(20,14,15,0.85)] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#e5323f]/60 hover:shadow-[0_0_0_1px_rgba(229,50,63,0.25),0_18px_40px_-18px_rgba(229,50,63,0.45)] md:p-4">
      <header className="flex min-h-[2.6rem] items-center gap-2.5">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e5323f] text-[12px] font-bold text-[#f4efe8]">{item.letter}</span>
        <h4 className="min-w-0 flex-1 text-[14px] font-medium leading-snug text-[#f4efe8] [overflow-wrap:anywhere] md:text-[15px]">{item.title}</h4>
        <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#b9b0a4]">Variante {item.variant}</span>
      </header>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-white/10 bg-[#0d0a0b]">
        <SketchView kind={item.sketch} />
        <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#b9b0a4] opacity-0 transition group-hover:opacity-100">
          Próximamente
        </span>
      </div>
    </article>
  );
}

/* ---------- Sección ---------- */

export default function ArtifactsSection() {
  const [filter, setFilter] = useState<Filter>("todos");
  const ref = useRef<HTMLElement>(null);

  // Aparición suave al entrar en pantalla (igual que el resto: fundido + subida)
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

  const visible = filter === "todos" ? GROUPS : GROUPS.filter((g) => g.id === filter);

  return (
    <section id="artefactos" ref={ref} aria-labelledby="artefactos-title" className="relative scroll-mt-6 border-t border-white/[0.06] px-5 pb-[clamp(4rem,10dvh,7rem)] pt-[clamp(4rem,12dvh,8rem)] md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="reveal text-center">
          <p className="text-[clamp(11px,1vw,14px)] font-semibold uppercase tracking-[0.2em] text-[#e5323f]">Construye a tu manera</p>
          <h2 id="artefactos-title" className="mt-3 cat-serif text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.05] text-[#f4efe8]">
            <em className="text-[#e5323f]">Artefactos</em> &amp; Componentes
          </h2>
          <p className="mx-auto mt-4 max-w-[44rem] text-balance text-[clamp(15px,1.25vw,19px)] leading-snug text-[#cfc7bc]">
            Explora y combina bloques prediseñados para crear tu web a medida: elige cómo organizar tus portadas, menús, ubicaciones y datos de contacto.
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

        {/* Grupos: dos por fila en escritorio, uno en móvil */}
        <div key={filter} className={`mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-12 ${visible.length > 1 ? "lg:grid-cols-[repeat(2,minmax(0,1fr))]" : ""}`}>
          {visible.map((g) => (
            <div key={g.id} className="reveal">
              <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#e5323f] md:text-sm">{g.label}</h3>
              <div className={`grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[repeat(2,minmax(0,1fr))] ${visible.length === 1 ? "lg:gap-6" : ""}`}>
                {g.items.map((it) => <ArtifactCard key={it.letter} item={it} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
