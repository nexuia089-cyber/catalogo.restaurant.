"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Eye,
  MapPin,
  Phone,
  ShoppingBag,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react";
import { FILTERS, SITES, type Filter, type Site } from "@/lib/catalog";

const STORAGE_KEY = "sold-sites";

const TAG_ICONS: Record<string, LucideIcon> = {
  "Menú digital": UtensilsCrossed,
  Reservas: CalendarCheck,
  Mapa: MapPin,
  Contacto: Phone,
};

interface SaleRecord {
  slug: string;
  restaurant: string;
  phone: string;
  date: string;
}

function readSales(): SaleRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as SaleRecord[]) : [];
  } catch {
    return [];
  }
}

export default function Catalog() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [sold, setSold] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<Site | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const load = () => setSold(readSales().map((s) => s.slug));
    load();
    setReady(true);
    const onReset = () => load();
    window.addEventListener("catalog-reset", onReset);
    window.addEventListener("storage", onReset);
    return () => {
      window.removeEventListener("catalog-reset", onReset);
      window.removeEventListener("storage", onReset);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const available = SITES.filter((s) => !sold.includes(s.slug));
  const visible = available.filter((s) => filter === "Todos" || s.category === filter);

  const openModal = (site: Site) => {
    setName("");
    setPhone("");
    setSelected(site);
  };

  const confirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const sales = readSales();
    sales.push({
      slug: selected.slug,
      restaurant: name.trim(),
      phone: phone.trim(),
      date: new Date().toISOString(),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
    setSold(sales.map((s) => s.slug));
    setToast(`¡Reserva confirmada! "${selected.name}" ahora es exclusiva de ${name.trim()}.`);
    setSelected(null);
  };

  return (
    <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-4xl font-semibold md:text-5xl">Catálogo exclusivo</h2>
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
              filter === f
                ? "border-gold bg-gold text-black"
                : "border-white/15 text-stone-300 hover:border-gold/60 hover:text-white"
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
          <article
            key={site.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-gold/40"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.image}
                alt={`Vista previa de la web ${site.name}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-gold backdrop-blur">
                {site.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-2xl font-semibold">{site.name}</h3>
              <p className="mt-1 text-sm text-stone-400">{site.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.includes.map((tag) => {
                  const Icon = TAG_ICONS[tag] ?? CheckCircle2;
                  return (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-stone-300"
                    >
                      <Icon size={13} className="text-gold" />
                      {tag}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-3xl font-semibold text-gold">
                {site.price} €<span className="ml-2 text-xs font-normal text-stone-500">pago único</span>
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`/demos/${site.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-3 py-2.5 text-sm font-medium transition hover:bg-white/10"
                >
                  <Eye size={16} /> Ver Demo en Vivo
                </a>
                <button
                  onClick={() => openModal(site)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-3 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  <ShoppingBag size={16} /> Elegir esta Web
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <form
            onSubmit={confirm}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#15110d] p-8"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar"
              className="absolute right-4 top-4 text-stone-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <h3 id="modal-title" className="font-serif text-2xl font-semibold">
              Elegir «{selected.name}»
            </h3>
            <p className="mt-1 text-sm text-stone-400">
              Esta web es única: una vez confirmada, será solo tuya.
            </p>
            <label className="mt-6 block text-sm text-stone-300">
              Nombre del restaurante
              <input
                required
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-gold"
              />
            </label>
            <label className="mt-4 block text-sm text-stone-300">
              Teléfono / WhatsApp
              <input
                required
                type="tel"
                minLength={6}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-gold"
              />
            </label>
            <button
              type="submit"
              className="mt-7 w-full rounded-lg bg-gold py-3 font-semibold text-black transition hover:brightness-110"
            >
              Confirmar selección
            </button>
          </form>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="animate-toast fixed right-4 top-4 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-950/95 p-4 shadow-2xl"
        >
          <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-400" size={20} />
          <p className="text-sm text-emerald-50">{toast}</p>
          <button onClick={() => setToast(null)} aria-label="Cerrar notificación" className="text-emerald-300">
            <X size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
