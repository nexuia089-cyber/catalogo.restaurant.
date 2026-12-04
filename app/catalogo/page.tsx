import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "Catálogo — CUVÉE" };

// Pantalla fija: ocupa exactamente la ventana y no hace scroll.
export default function CatalogPage() {
  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-ink">
      <SiteNav />
      <Catalog />
    </main>
  );
}
