"use client";

import { useEffect, useState } from "react";
import { SITES, type Category, type Site } from "@/lib/catalog";
import { addSale, readSales, subscribeSales } from "@/lib/sales";
import ChooseModal from "./ChooseModal";
import SiteGrid from "./SiteGrid";
import Toast from "./Toast";

/** Webs disponibles de una categoría. Las vendidas (localStorage) desaparecen en vivo. */
export default function CategoryWebs({ category }: { category: Category }) {
  const [sold, setSold] = useState<string[]>([]);
  const [selected, setSelected] = useState<Site | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const load = () => setSold(readSales().map((s) => s.slug));
    load();
    return subscribeSales(load);
  }, []);

  // Categoría sin páginas todavía: no se muestra nada (ni títulos, ni recuadros, ni avisos)
  if (!SITES.some((s) => s.category === category)) return null;

  return (
    <>
      <SiteGrid category={category} sites={SITES.filter((s) => s.category === category && !sold.includes(s.slug))} onChoose={setSelected} />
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
    </>
  );
}
