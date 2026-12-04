import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import DemoActions from "@/components/DemoActions";
import { SITES, categorySlug, getSite } from "@/lib/catalog";

export function generateStaticParams() {
  return SITES.map((s) => ({ slug: s.slug }));
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const site = getSite(slug);
  if (!site) notFound();

  // Webs con propuesta completa: se muestra la web real a pantalla completa bajo la barra de compra.
  if (site.demoUrl) {
    return (
      <main className="flex h-dvh flex-col">
        <div className="z-10 flex flex-wrap items-center justify-between gap-2 bg-cream px-4 py-2 text-sm font-medium text-ruby-deep">
          <span>Demo de «{site.name}» — así se vería tu web</span>
          <div className="flex items-center gap-4">
            <Link href={`/catalogo/${categorySlug(site.category)}`} className="inline-flex items-center gap-1 underline">
              <ArrowLeft size={14} /> Volver al catálogo
            </Link>
            <a href={site.demoUrl} target="_blank" rel="noopener" className="underline">Abrir a pantalla completa</a>
            <DemoActions site={site} />
          </div>
        </div>
        <iframe src={site.demoUrl} title={`Web de ${site.name}`} className="w-full flex-1 border-0" />
      </main>
    );
  }

  return (
    <main>
      <div className="sticky top-0 z-10 flex items-center justify-between bg-cream px-4 py-2 text-sm font-medium text-ruby-deep">
        <span>Demo de «{site.name}» — así se vería tu web</span>
        <div className="flex items-center gap-4">
          <Link href={`/catalogo/${categorySlug(site.category)}`} className="inline-flex items-center gap-1 underline">
            <ArrowLeft size={14} /> Volver al catálogo
          </Link>
          <DemoActions site={site} />
        </div>
      </div>
      <section
        className="flex min-h-[70vh] items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.75)),url(${site.image})` }}
      >
        <div className="px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-ruby">{site.category}</p>
          <h1 className="mt-4 font-serif text-6xl font-semibold md:text-8xl">{site.name}</h1>
          <p className="mt-4 text-lg text-stone-200">{site.tagline}</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-20 md:grid-cols-2">
        {[
          { icon: UtensilsCrossed, title: "Menú digital", text: "Carta siempre actualizada, con fotos y alérgenos." },
          { icon: CalendarCheck, title: "Reservas", text: "Tus clientes reservan mesa en dos clics." },
          { icon: MapPin, title: "Mapa", text: "Ubicación y cómo llegar, integrada." },
          { icon: Phone, title: "Contacto", text: "Teléfono, WhatsApp y horarios a la vista." },
        ]
          .filter((b) => site.includes.includes(b.title))
          .map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Icon className="text-ruby" />
              <h2 className="mt-3 font-serif text-2xl">{title}</h2>
              <p className="mt-1 text-stone-400">{text}</p>
            </div>
          ))}
      </section>
    </main>
  );
}
