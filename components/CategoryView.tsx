"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { CONTACTO, type CategoryPage, type PageIcon, type WebFicha } from "@/lib/catalog";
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

/** Tarjeta de una web: captura de portada, icono, nombre y descripción. Abre la plantilla al tocarla. */
function WebCard({ p, i }: { p: CategoryPage; i: number }) {
  return (
    <a href={versioned(p.href)} aria-label={`${p.name}: ${p.desc}`} data-cursor className="group block min-w-0 outline-none">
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
  );
}

const fmtPrice = (n: number) => `${n.toLocaleString("es-ES")} €`;

/** Icono pequeño de línea para cada bloque de la ficha. */
function FichaIcon({ d }: { d: React.ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-ruby-bright">
      {d}
    </svg>
  );
}

function FichaBlock({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <FichaIcon d={icon} />
      <div className="min-w-0 flex-1">
        <h4 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-cream">{title}</h4>
        <div className="mt-1.5 text-[15px] leading-relaxed text-[#c9bfb1]">{children}</div>
      </div>
    </div>
  );
}

/** Iconos de línea (Lucide) de la píldora "Datos y redes de contacto": teléfono, Facebook, correo, Instagram y TikTok. */
const CONTACT_ICONS: { label: string; d: React.ReactNode }[] = [
  { label: "Teléfono", d: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /> },
  { label: "Facebook", d: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" /> },
  { label: "Correo", d: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></> },
  { label: "Instagram", d: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
  { label: "TikTok", d: <path d="M16 3c.4 2.6 2 4.2 4.5 4.5v3.2c-1.7 0-3.2-.5-4.5-1.4V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3H16Z" /> },
];

function ContactIcons() {
  return (
    <span className="inline-flex items-center gap-1.5 border-l border-ruby/40 pl-2 text-ruby-bright">
      {CONTACT_ICONS.map((i) => (
        <svg key={i.label} role="img" aria-label={i.label} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[15px] w-[15px] shrink-0">
          <title>{i.label}</title>
          {i.d}
        </svg>
      ))}
    </span>
  );
}

/** Escala de alcance del paquete: 1 es la base esencial y 4 el más completo. Ningún nivel es "peor": cambia el alcance. */
const NIVELES = ["Esencial", "Estándar", "Avanzado", "Integral"];

/** Barra de alcance (1 a 4) según el precio dentro de la categoría, con su etiqueta. */
function Nivel({ n, total }: { n: number; total: number }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#c9bfb1]">
      <span aria-hidden className="flex gap-1">
        {Array.from({ length: total }, (_, k) => (
          <span key={k} className={`h-1.5 w-5 rounded-full ${k < n ? "bg-ruby-bright shadow-[0_0_10px_rgba(232,64,95,0.6)]" : "bg-cream/15"}`} />
        ))}
      </span>
      <span>Alcance · Nivel {n} de {total}</span>
      {NIVELES[n - 1] && <span className="rounded-full border border-ruby-bright/50 bg-ruby/20 px-2 py-[2px] text-[10.5px] tracking-[0.12em] text-ruby-bright">{NIVELES[n - 1]}</span>}
    </span>
  );
}

/** Ficha desplegable a la derecha de cada web: código, precio, resumen y, al desplegar, qué incluye. */
function Ficha({ name, f, nivel, total }: { name: string; f: WebFicha; nivel: number; total: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const top = nivel === total;
  const resumen = [
    { k: "Galería", v: f.fotos },
    { k: "Soporte", v: f.soporte.split(" + ")[0].replace(/ gratuitas? cuando sean? requeridas?/, "") + " gratis" },
    { k: "Ampliable", v: f.permiteAgregar ? "Sí, +1 sección" : "No" },
  ];
  return (
    <aside
      aria-label={`Ficha #${f.code}`}
      className={`relative flex h-full flex-col overflow-hidden rounded-[clamp(18px,2.4vw,34px)] border bg-[radial-gradient(120%_70%_at_100%_0%,rgba(179,32,58,0.32),transparent_60%),radial-gradient(90%_60%_at_0%_100%,rgba(110,15,34,0.35),transparent_65%),linear-gradient(180deg,#160c0f,#0b0708)] shadow-[0_30px_70px_-35px_rgba(179,32,58,0.55)] ${top ? "border-ruby-bright/70" : "border-ruby/35"}`}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ruby-deep via-ruby-bright to-ruby-deep" />
      <div className="flex flex-1 flex-col gap-[clamp(16px,2vw,24px)] px-[clamp(18px,2.2vw,32px)] pb-[clamp(18px,2vw,26px)] pt-[clamp(20px,2.2vw,30px)]">
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[8px] bg-ruby px-2.5 py-1 font-mono text-[13px] font-semibold tracking-[0.06em] text-cream">#{f.code}</span>
              {f.badge && (
                <span className={`rounded-full px-2.5 py-[3px] text-[11px] font-semibold uppercase tracking-[0.1em] ${top ? "bg-ruby-bright text-ink" : "border border-ruby-bright/60 text-ruby-bright"}`}>{f.badge}</span>
              )}
            </div>
            <p className="mt-2.5 truncate font-serif text-[clamp(20px,1.9vw,26px)] leading-tight text-cream">{name}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? `Ocultar detalles de #${f.code}` : `Ver detalles de #${f.code}`}
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border transition-colors focus-visible:outline-none ${open ? "border-ruby-bright bg-ruby text-cream" : "border-ruby/60 bg-ruby/15 text-cream hover:border-ruby-bright hover:bg-ruby focus-visible:border-ruby-bright"}`}
          >
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        <div>
          <p className="flex items-baseline gap-2.5">
            <span className="font-serif text-[clamp(44px,4.6vw,64px)] leading-none text-cream">
              {f.price.toLocaleString("es-ES")}
              <span className="ml-1 text-ruby-bright">€</span>
            </span>
            <span className="text-[15px] text-[#a89f92]">/ proyecto</span>
          </p>
          <div className="mt-3">
            <Nivel n={nivel} total={total} />
          </div>
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#a89f92]">Incluye</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {f.incluye.map((x) => (
              <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-ruby/45 bg-ruby/15 px-3 py-1 text-[13.5px] text-cream">
                {x}
                {x === CONTACTO && <ContactIcons />}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-auto grid grid-cols-3 gap-2">
          {resumen.map((r) => (
            <div key={r.k} className="min-w-0 rounded-[12px] border border-cream/[0.08] bg-ink/45 px-3 py-2.5">
              <dt className="text-[10.5px] uppercase tracking-[0.12em] text-[#a89f92]">{r.k}</dt>
              <dd className="mt-1 text-[13.5px] font-medium leading-snug text-cream">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div id={id} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" inert={!open}>
          <div className="border-t border-ruby/30 bg-ink/35 px-[clamp(18px,2.2vw,32px)] pb-[clamp(18px,2vw,26px)] pt-5">
            <h3 className="text-[12px] font-medium uppercase tracking-[0.16em] text-ruby-bright">Ficha técnica · Detalles de la página</h3>
            <div className="mt-4 grid gap-5">
              <FichaBlock title="Galería y fotos incluidas" icon={<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5L5 20" /></>}>
                <p>{f.galeria}</p>
              </FichaBlock>
              <FichaBlock title="Actualizaciones y soporte" icon={<><path d="M20 11a8 8 0 0 0-14.7-4.4L4 8" /><path d="M4 3v5h5" /><path d="M4 13a8 8 0 0 0 14.7 4.4L20 16" /><path d="M20 21v-5h-5" /></>}>
                <p>{f.soporte}</p>
              </FichaBlock>
              <FichaBlock title="Secciones" icon={<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>}>
                <ul className="grid gap-1">
                  <li className="flex items-start gap-2"><span aria-hidden className="text-ruby-bright">✓</span>Se puede quitar cualquier sección existente si no se necesita.</li>
                  {f.permiteAgregar ? (
                    <li className="flex items-start gap-2"><span aria-hidden className="text-ruby-bright">✓</span>Permite agregar una sección nueva (ej. reservas, reseñas…).</li>
                  ) : (
                    <li className="flex items-start gap-2 text-[#8f867a]"><span aria-hidden>✕</span>No permite agregar secciones nuevas.</li>
                  )}
                </ul>
              </FichaBlock>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Vista interna de una categoría: barra con ruta CUVÉE / Categoría y cuadrícula de 2 columnas con las webs. */
export default function CategoryView({ name, pages }: { name: string; pages: CategoryPage[] }) {
  // Si las webs tienen ficha, cada fila muestra la web a la izquierda y su ficha desplegable a la derecha.
  const fichadas = pages
    .filter((p): p is CategoryPage & { ficha: WebFicha } => !!p.ficha)
    .map((p) => ({ p, f: p.ficha }))
    .sort((a, b) => a.f.price - b.f.price);
  const conFichas = fichadas.length > 0;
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

      {conFichas ? (
      <main className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,56px)] pb-24 pt-[clamp(24px,4vw,48px)]">
        <nav aria-label="Categorías de precio" className="mb-[clamp(28px,3.4vw,48px)] flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[12px] font-medium uppercase tracking-[0.16em] text-[#a89f92]">Por precio</span>
          {fichadas.map(({ p, f }, k) => (
            <a key={p.href} href={`#${f.code.toLowerCase()}`} className={`rounded-full border px-3.5 py-1.5 text-[14px] transition-colors hover:border-ruby-bright hover:bg-ruby hover:text-cream ${k === fichadas.length - 1 ? "border-ruby-bright/70 bg-ruby/25 text-cream" : "border-ruby/40 bg-ruby/10 text-cream/90"}`}>
              <span className="font-mono text-[12px] text-ruby-bright">#{f.code}</span> · {f.price.toLocaleString("es-ES")} €
            </a>
          ))}
        </nav>
        <div className="grid grid-cols-1 gap-y-[clamp(44px,4.4vw,72px)]">
          {pages.map((p, i) => (
            <section key={p.href} id={p.ficha?.code.toLowerCase()} className="grid scroll-mt-28 grid-cols-1 items-stretch gap-x-[clamp(20px,2.6vw,40px)] gap-y-5 min-[761px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              <WebCard p={p} i={i} />
              {p.ficha && <Ficha name={p.name} f={p.ficha} nivel={fichadas.findIndex((x) => x.p === p) + 1} total={fichadas.length} />}
            </section>
          ))}
        </div>
      </main>
      ) : (
      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-[clamp(20px,2.6vw,40px)] gap-y-[clamp(40px,4vw,64px)] px-[clamp(16px,4vw,56px)] pb-24 pt-[clamp(24px,4vw,48px)] min-[761px]:grid-cols-2">
        {pages.map((p, i) => (
          <WebCard key={p.href} p={p} i={i} />
        ))}
      </main>
      )}
    </>
  );
}
