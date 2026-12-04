import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import RestoreButton from "@/components/RestoreButton";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "Catálogo — CUVÉE" };

export default function CatalogPage() {
  return (
    <main className="bg-ink">
      <SiteNav />
      <Catalog />
      <section id="como-funciona" className="mx-auto max-w-4xl scroll-mt-8 px-6 py-20 text-center">
        <h2 className="font-serif text-4xl text-cream">Cómo funciona</h2>
        <p className="mt-4 text-stone-400">
          Elige tu diseño, confirma el nombre de tu restaurante y tu WhatsApp, y recibe tu web lista para usar, con menú digital y reservas incluidos.
        </p>
      </section>
      <footer id="contacto" className="scroll-mt-8 border-t border-ruby/20 px-6 py-10 text-center text-sm text-stone-500">
        <p>© {new Date().getFullYear()} CUVÉE. Webs exclusivas para restaurantes.</p>
        <div className="mt-4">
          <RestoreButton />
        </div>
      </footer>
    </main>
  );
}
