import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "Cómo funciona — CUVÉE" };

export default function HowItWorks() {
  return (
    <main className="min-h-dvh bg-ink">
      <SiteNav />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-cream md:text-5xl">Cómo funciona</h1>
        <p className="mt-6 text-lg text-stone-400">
          Elige una categoría, descubre los diseños disponibles y abre su demo en vivo. Cuando encuentres el tuyo,
          confirma el nombre de tu restaurante y tu WhatsApp: esa web será solo tuya y desaparecerá del catálogo.
          Incluye menú digital y reservas, y llega lista para usar.
        </p>
      </section>
    </main>
  );
}
