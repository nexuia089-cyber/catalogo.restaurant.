import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/components/CategoryView";
import { CATEGORIES, CATEGORY_PAGES, categorySlug, getCategory } from "@/lib/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: categorySlug(c) }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const category = getCategory((await params).categoria);
  return { title: category ? `CUVÉE · ${category}` : "CUVÉE · Categoría" };
}

export default async function CategoryPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) notFound();

  return (
    <div className="min-h-dvh bg-ink">
      <CategoryView name={category} pages={CATEGORY_PAGES[category]} />
    </div>
  );
}
