import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CategoryWebs from "@/components/CategoryWebs";
import SiteNav from "@/components/SiteNav";
import { CATEGORIES, categorySlug, getCategory } from "@/lib/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: categorySlug(c) }));
}

export default async function CategoryPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) notFound();

  return (
    <main className="min-h-dvh bg-ink pb-20">
      <SiteNav />
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 md:px-14">
        <Link href="/catalogo" className="inline-flex items-center gap-2 text-sm text-ruby transition hover:text-cream">
          <ArrowLeft size={16} /> Volver al catálogo
        </Link>
      </div>
      <CategoryWebs category={category} />
    </main>
  );
}
