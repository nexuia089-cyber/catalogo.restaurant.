"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, Eye, MapPin, Phone, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { FILTERS, SITES, type Filter, type Site } from "@/lib/catalog";
import { addSale, readSales, subscribeSales } from "@/lib/sales";
import ChooseModal from "./ChooseModal";
import Toast from "./Toast";

const TAG_ICONS: Record<string, LucideIcon> = {
  "Menú digital": UtensilsCrossed,
  Reservas: CalendarCheck,
  Mapa: MapPin,
  Contacto: Phone,
};

export default function Catalog() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [sold, setSold] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<Site | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Lee las ventas al montar y se mantiene en vivo (misma pestaña, otras pestañas y botón de restaurar).
  useEffect(() => {
    const load = () => setSold(readSales().map((s) => s.slug));
    load();
    setReady(true);
    return subscribeSales(load);
  }, []);

  const available = SITES.filter((s) => !sold.includes(s.slug));
  const visible = available.filter((s) => filter === "Todos" || s.category === filter);

  return (
    <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-4xl text-cream md:text-5xl">Catálogo exclusivo</h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-400">
          Cada diseño se vende una sola vez. Cuando lo eliges, desaparece para siempre.
        </p>
      </div>

      <div role="tablist" aria-label="Filtrar por tipo de restaurante" className="mb-12 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
              filter === f ? "border-cream bg-cream text-ruby-deep" : "border-ruby/50 text-stone-300 hover:border-ruby hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {ready && visible.length === 0 && (
        <p className="rounded-2xl border border-dashed border-white/15 py-20 text-center text-stone-400">
          {available.length === 0
            ? "¡Todas las webs han sido vendidas! Pronto añadiremos nuevos diseños."
            : "No quedan webs disponibles en esta categoría."}
        </p>
      )}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((site) => (
          <article key={site.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-ruby/25 bg-white/[0.03] transition hover:border-ruby/70">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#1a0d10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.image} alt={`Vista previa de la web ${site.name}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-cream backdrop-blur">{site.category}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-2xl text-cream">{site.name}</h3>
              <p className="mt-1 text-sm text-stone-400">{site.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.includes.map((tag) => {
                  const Icon = TAG_ICONS[tag] ?? CheckCircle2;
                  return (
                    <li key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-stone-300">
                      <Icon size={13} className="text-ruby" />
                      {tag}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 font-serif text-3xl text-cream">
                {site.price} €<span className="ml-2 font-sans text-xs text-stone-500">pago único</span>
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={`/demos/${site.slug}`} className="inline-flex items-center justify-center gap-2 rounded-lg border border-ruby/60 px-3 py-2.5 text-sm font-medium text-cream transition hover:bg-ruby/20">
                  <Eye size={16} /> Ver Demo en Vivo
                </a>
                <button onClick={() => setSelected(site)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-cream px-3 py-2.5 text-sm font-semibold text-ruby-deep transition hover:opacity-90">
                  <ShoppingBag size={16} /> Elegir esta Web
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <ChooseModal
          site={selected}
          onClose={() => setSelected(null)}
          onConfirm={({ restaurant, phone }) => {
            addSale({ slug: selected.slug, restaurant, phone });
            setToast(`¡Reserva confirmada! "${selected.name}" ahora es exclusiva de ${restaurant}.`);
            setSelected(null);
          }}
        />
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </section>
  );
}
