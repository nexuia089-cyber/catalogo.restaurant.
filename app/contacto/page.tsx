import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = { title: "Contacto — CUVÉE" };

export default function Contact() {
  return (
    <main className="min-h-dvh bg-ink">
      <SiteNav />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-cream md:text-5xl">Contacto</h1>
        <p className="mt-6 text-lg text-stone-400">
          ¿Quieres tu web? Elige un diseño en el catálogo y déjanos el nombre de tu restaurante y tu teléfono o
          WhatsApp: nos pondremos en contacto contigo.
        </p>
        <Link href="/catalogo" className="mt-10 inline-block rounded-full bg-cream px-8 py-3 font-medium text-ruby-deep transition hover:opacity-90">
          Ir al catálogo
        </Link>
      </section>
    </main>
  );
}
