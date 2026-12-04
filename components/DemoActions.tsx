"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { categorySlug, type Site } from "@/lib/catalog";
import { addSale, readSales, subscribeSales } from "@/lib/sales";
import ChooseModal from "./ChooseModal";
import Toast from "./Toast";

/** Botón "Elegir esta Web" dentro de la demo. Al confirmar vuelve al catálogo, que ya no mostrará la web. */
export default function DemoActions({ site }: { site: Site }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSold, setIsSold] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const load = () => setIsSold(readSales().some((s) => s.slug === site.slug));
    load();
    return subscribeSales(load);
  }, [site.slug]);

  return (
    <>
      <button
        disabled={isSold}
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-ruby-deep px-4 py-1.5 text-sm font-semibold text-cream transition hover:opacity-90 disabled:opacity-50"
      >
        <ShoppingBag size={14} /> {isSold ? "Web vendida" : "Elegir esta Web"}
      </button>
      {open && (
        <ChooseModal
          site={site}
          onClose={() => setOpen(false)}
          onConfirm={({ restaurant, phone }) => {
            addSale({ slug: site.slug, restaurant, phone });
            setOpen(false);
            setToast(`¡Reserva confirmada! "${site.name}" ahora es exclusiva de ${restaurant}.`);
            setTimeout(() => router.push(`/catalogo/${categorySlug(site.category)}`), 1600);
          }}
        />
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </>
  );
}
