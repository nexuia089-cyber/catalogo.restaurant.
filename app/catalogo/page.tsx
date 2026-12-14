import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import { Playfair_Display } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import ArtifactsSection from "@/components/ArtifactsSection";

// Serif editorial del encabezado y de los nombres de categoría.
const serif = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--cat-serif" });

export const metadata: Metadata = { title: "Catálogo — CUVÉE" };

// Primera pantalla fija (carrusel de categorías, exactamente la ventana); al hacer scroll, Artefactos & Componentes.
export default function CatalogPage() {
  return (
    <main className={`catalogo-bg ${serif.variable}`}>
      <div className="catalogo-hero flex h-dvh flex-col overflow-hidden">
        <SiteNav />
        <Catalog />
      </div>
      <ArtifactsSection />
    </main>
  );
}
