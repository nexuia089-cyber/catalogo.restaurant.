// Catálogo de webs exclusivas. Cada una es una pieza única (se vende una sola vez).

export const CATEGORIES = ["Italiano", "Asiático", "Postres", "Café & Brunch", "Autor & Grill"] as const;
export type Category = (typeof CATEGORIES)[number];

/** Slug de URL de una categoría: "Café & Brunch" → "cafe-brunch". */
export const categorySlug = (c: Category) =>
  c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getCategory = (slug: string) => CATEGORIES.find((c) => categorySlug(c) === slug);

/**
 * Portada de cada categoría en el carrusel principal: captura vertical (512×800, JPEG ligero) de una web real de public/webs.
 * Italiano: ruota-pizzeria · Asiático: asiatico · Postres: cuvee-postres · Café & Brunch: cuvee-cafe-bounce3 · Autor & Grill: cuvee-street-food.
 */
export const CATEGORY_COVERS: Record<Category, string> = {
  Italiano: "/images/covers/italiano.jpg",
  Asiático: "/images/covers/asiatico.jpg",
  Postres: "/images/covers/postres.jpg",
  "Café & Brunch": "/images/covers/cafe-brunch.jpg",
  "Autor & Grill": "/images/covers/autor-grill.jpg",
};

/** Icono de línea de cada página en la vista de categoría. */
export type PageIcon = "flame" | "fork" | "pizza" | "bowl" | "chopsticks" | "berry" | "cone" | "cup" | "croissant" | "knife";

export interface CategoryPage {
  name: string;
  desc: string;
  /** URL de la web: HTML autónomo en public/webs/… o una ruta de Next.js. */
  href: string;
  icon: PageIcon;
}

/** Webs de cada categoría (vista interna /catalogo/[categoria]). */
export const CATEGORY_PAGES: Record<Category, CategoryPage[]> = {
  Italiano: [
    { name: "Cocina italiana", desc: "Pizzería y cocina italiana nocturna con horno de leña.", href: "/webs/italiano/cuvee-italiano.html", icon: "flame" },
    { name: "Pasta fresca", desc: "Tajarin, ravioli y pappardelle amasados a mano cada mañana.", href: "/webs/italiano/cuvee-italiano3.html", icon: "fork" },
    { name: "Pizzería napolitana", desc: "Pizzería de barrio con masa de 48 horas y pedidos a domicilio.", href: "/webs/italiano/cuvee-pizzeria.html", icon: "pizza" },
    { name: "Pizza napoletana", desc: "Mesa giratoria de pizzas y pastas, carta y reservas.", href: "/webs/italiano/ruota-pizzeria.html", icon: "pizza" },
  ],
  Asiático: [
    { name: "Alta cocina asiática", desc: "Cocina asiática de autor, con carta y reservas.", href: "/webs/asiatico/asi.html", icon: "bowl" },
    { name: "Cocina asiática", desc: "Sushi, robata y cocina de autor, con reservas en línea.", href: "/webs/asiatico/asia.html", icon: "bowl" },
    { name: "Asiático", desc: "Dim sum, sushi, ramen, woks, cócteles y sake.", href: "/webs/asiatico/asiatico.html", icon: "chopsticks" },
    { name: "Omakase", desc: "Barra japonesa de autor: sushi, sashimi y menú omakase.", href: "/webs/asiatico/cuvee-omakase.html", icon: "bowl" },
  ],
  Postres: [
    { name: "Postres", desc: "Bar de postres fundentes, con carta y contacto.", href: "/webs/postres/cuvee-postres.html", icon: "berry" },
    { name: "CUVÉE Fruit", desc: "Helados y postres fríos con fruta de temporada, sin atajos.", href: "/webs/postres/cuvee-fruit-postres2.html", icon: "berry" },
    { name: "Gelateria", desc: "Helado artesanal cada mañana, sorbetes, conos y toppings.", href: "/webs/postres/cuvee-heladeria.html", icon: "cone" },
    { name: "CUVÉE Dulce", desc: "Heladería y pastelería de autor con obrador propio.", href: "/webs/postres/cuvee-dulce.html", icon: "cone" },
  ],
  "Café & Brunch": [
    { name: "Café & Brunch", desc: "Café de especialidad y horneados artesanales.", href: "/webs/cafe-brunch/matin.html", icon: "cup" },
    { name: "Brunch & Matcha", desc: "Café de especialidad, matcha y bollería artesanal.", href: "/webs/cafe-brunch/brunch-matcha.html", icon: "croissant" },
    { name: "Café & Bakery", desc: "Espresso, cafés fríos, especiales y pastelería.", href: "/webs/cafe-brunch/cuvee-cafe-bounce3.html", icon: "cup" },
    { name: "Horno & Brunch", desc: "Café de especialidad, horno propio y brunch sin prisa.", href: "/webs/cafe-brunch/cuvee-cafe-brunch.html", icon: "croissant" },
  ],
  "Autor & Grill": [
    { name: "Autor & Grill", desc: "Cocina de autor y brasa de encina, con pedido a domicilio.", href: "/webs/autor-grill/cuvee-autor-grill.html", icon: "knife" },
    { name: "Brasas", desc: "Cortes madurados y cocina de autor al fuego vivo.", href: "/webs/autor-grill/cuvee-brasas-fuego.html", icon: "flame" },
    { name: "Street food", desc: "Tacos, kebabs y burritos para llevar.", href: "/webs/autor-grill/cuvee-street-food.html", icon: "flame" },
    { name: "Street Grill", desc: "Smash burgers, French tacos, paninis y patatas.", href: "/webs/autor-grill/cuvee-street.html", icon: "flame" },
  ],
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
