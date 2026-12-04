// Catálogo de webs exclusivas. Cada una es una pieza única (se vende una sola vez).

export const CATEGORIES = ["Italiano", "Asiático", "Postres", "Café & Brunch", "Autor & Grill"] as const;
export type Category = (typeof CATEGORIES)[number];

/** Slug de URL de una categoría: "Café & Brunch" → "cafe-brunch". */
export const categorySlug = (c: Category) =>
  c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getCategory = (slug: string) => CATEGORIES.find((c) => categorySlug(c) === slug);

/** Imagen de portada de cada categoría (la que ve el carrusel principal). */
export const CATEGORY_COVERS: Record<Category, string> = {
  Italiano: "/images/pizza.jpg",
  Asiático: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=75",
  Postres: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=75",
  "Café & Brunch": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=75",
  "Autor & Grill": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=75",
};

export interface Site {
  slug: string;
  name: string;
  category: Category;
  image: string;
  includes: string[];
  price: number;
  tagline: string;
}

// Vacío a propósito: aquí se añadirán las páginas reales de cada categoría.
export const SITES: Site[] = [];

export const getSite = (slug: string) => SITES.find((s) => s.slug === slug);
