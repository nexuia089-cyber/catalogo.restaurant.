import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import { Playfair_Display } from "next/font/google";
import SiteNav from "@/components/SiteNav";

// Serif editorial del encabezado y de los nombres de categoría.
const serif = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--cat-serif" });

export const metadata: Metadata = { title: "Catálogo — CUVÉE" };

// Pantalla fija: ocupa exactamente la ventana y no hace scroll.
export default function CatalogPage() {
  return (
    <main className={`catalogo-bg flex h-dvh flex-col overflow-hidden ${serif.variable}`}>
      <SiteNav />
      <Catalog />
    </main>
  );
}
