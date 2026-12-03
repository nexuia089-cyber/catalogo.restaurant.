"use client";

import { CalendarCheck, CheckCircle2, Eye, MapPin, Phone, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Category, Site } from "@/lib/catalog";

const TAG_ICONS: Record<string, LucideIcon> = {
  "Menú digital": UtensilsCrossed,
  Reservas: CalendarCheck,
  Mapa: MapPin,
  Contacto: Phone,
};

/** Webs disponibles de la categoría que está en el centro del carrusel. */
export default function SiteGrid({ category, sites, onChoose }: { category: Category; sites: Site[]; onChoose: (s: Site) => void }) {
  return (
    <div id="webs-categoria" className="mx-auto max-w-7xl scroll-mt-6 px-6">
      <h3 className="mb-8 text-center font-serif text-3xl uppercase tracking-wide text-cream">{category}</h3>

      {sites.length === 0 ? (
        <p className="mx-auto max-w-md rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center text-stone-400">
          Todas las webs de «{category}» han sido vendidas.
        </p>
      ) : (
        <div key={category} className="animate-toast grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <article key={site.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-ruby/25 bg-white/[0.03] transition hover:border-ruby/70">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a0d10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.image} alt={`Vista previa de la web ${site.name}`} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h4 className="font-serif text-2xl text-cream">{site.name}</h4>
                <p className="mt-1 text-sm text-stone-400">{site.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {site.includes.map((tag) => {
                    const Icon = TAG_ICONS[tag] ?? CheckCircle2;
                    return (
                      <li key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-stone-300">
                        <Icon size={13} className="text-ruby" /> {tag}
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
                  <button onClick={() => onChoose(site)} className="inline-flex items-center justify-center gap-2 rounded-lg bg-cream px-3 py-2.5 text-sm font-semibold text-ruby-deep transition hover:opacity-90">
                    <ShoppingBag size={16} /> Elegir esta Web
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
