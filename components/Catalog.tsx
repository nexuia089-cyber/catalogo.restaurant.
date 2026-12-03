"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, SITES, type Site } from "@/lib/catalog";
import { addSale, readSales, subscribeSales } from "@/lib/sales";
import CategoryCarousel from "./CategoryCarousel";
import ChooseModal from "./ChooseModal";
import Toast from "./Toast";

/** Catálogo: un carrusel infinito por categoría. Las webs vendidas (localStorage) desaparecen en vivo. */
export default function Catalog() {
  const [sold, setSold] = useState<string[]>([]);
  const [selected, setSelected] = useState<Site | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const load = () => setSold(readSales().map((s) => s.slug));
    load();
    return subscribeSales(load);
  }, []);

  return (
    <section id="catalogo" className="scroll-mt-8 bg-ink py-24">
      <div className="mb-16 px-6 text-center">
        <h2 className="font-serif text-4xl text-cream md:text-5xl">Catálogo exclusivo</h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-400">
          Desliza cada categoría. Cada diseño se vende una sola vez: cuando lo eliges, desaparece para siempre.
        </p>
      </div>

      <div className="space-y-28">
        {CATEGORIES.map((cat) => (
          <CategoryCarousel
            key={cat}
            category={cat}
            sites={SITES.filter((s) => s.category === cat && !sold.includes(s.slug))}
            onChoose={setSelected}
          />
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
