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
  /** Web completa e independiente (HTML/CSS/JS en /public). Si existe, la demo la muestra en vivo. */
  demoUrl?: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`;
const ALL = ["Menú digital", "Reservas", "Mapa", "Contacto"];
const NO_BOOKING = ["Menú digital", "Mapa", "Contacto"];

export const SITES: Site[] = [
  // ── Italiano ──
  { slug: "cuvee", name: "CUVÉE", category: "Italiano", image: "/images/demos/cuvee-italiano.jpg", includes: ALL, price: 520, tagline: "Pizzería nocturna: masa lenta, fuego vivo y carta interactiva.", demoUrl: "/demos/italiano/cuvee/index.html" },
  { slug: "forno-rosso", name: "Forno Rosso", category: "Italiano", image: "/images/pizza.jpg", includes: ALL, price: 490, tagline: "Pizza al horno de leña, tradición napolitana." },
  { slug: "trattoria-luna", name: "Trattoria Luna", category: "Italiano", image: u("photo-1621996346565-e3dbc646d9a9"), includes: ALL, price: 450, tagline: "Pasta fresca con alma italiana." },
  { slug: "nonna-rosa", name: "Nonna Rosa", category: "Italiano", image: u("photo-1473093295043-cdd812d0e601"), includes: NO_BOOKING, price: 380, tagline: "Recetas de familia, mesa larga." },
  { slug: "il-vicolo", name: "Il Vicolo", category: "Italiano", image: u("photo-1513104890138-7c749659a591"), includes: ALL, price: 420, tagline: "Osteria de barrio con vinos selectos." },
  { slug: "bella-notte", name: "Bella Notte", category: "Italiano", image: u("photo-1565299624946-b28f40a0ae38"), includes: ALL, price: 470, tagline: "Cenas a la luz de las velas." },
  // ── Asiático ──
  { slug: "sakura-omakase", name: "Sakura Omakase", category: "Asiático", image: u("photo-1579871494447-9811cf80d66c"), includes: ["Menú digital", "Reservas", "Contacto"], price: 540, tagline: "Sushi artesanal y experiencia omakase." },
  { slug: "asian-fusion", name: "Asian Fusion", category: "Asiático", image: u("photo-1553621042-f6e147245754"), includes: ALL, price: 510, tagline: "Cocina fusión de wok y brasa." },
  { slug: "umami-lab", name: "Umami Lab", category: "Asiático", image: u("photo-1569718212165-3a8278d5f624"), includes: NO_BOOKING, price: 400, tagline: "Ramen de autor, caldos de 48 horas." },
  { slug: "dragon-noodle", name: "Dragon Noodle", category: "Asiático", image: u("photo-1617196034796-73dfa7b1fd56"), includes: NO_BOOKING, price: 360, tagline: "Fideos, dim sum y street food." },
  { slug: "kohaku", name: "Kōhaku", category: "Asiático", image: u("photo-1611143669185-af224c5e3252"), includes: ALL, price: 560, tagline: "Barra japonesa íntima, ocho asientos." },
  // ── Postres ──
  { slug: "dolce-atelier", name: "Dolce Atelier", category: "Postres", image: u("photo-1488477181946-6428a0291777"), includes: NO_BOOKING, price: 340, tagline: "Pastelería fina y entremets." },
  { slug: "maison-sucre", name: "Maison Sucre", category: "Postres", image: u("photo-1565958011703-44f9829ba187"), includes: NO_BOOKING, price: 330, tagline: "Tartas de temporada hechas a diario." },
  { slug: "cacao-creme", name: "Cacao & Crème", category: "Postres", image: u("photo-1578985545062-69928b1d9587"), includes: ALL, price: 360, tagline: "Chocolate de origen en todas sus formas." },
  { slug: "petit-four", name: "Petit Four", category: "Postres", image: u("photo-1551024601-bec78aea704b"), includes: NO_BOOKING, price: 310, tagline: "Bocados dulces para regalar." },
  { slug: "artisan-desserts", name: "Artisan Desserts", category: "Postres", image: u("photo-1606313564200-e75d5e30476c"), includes: ALL, price: 390, tagline: "Postres de autor con emplatado de galería." },
  // ── Café & Brunch ──
  { slug: "aroma-brunch", name: "Aroma Brunch", category: "Café & Brunch", image: u("photo-1554118811-1e0d58224f24"), includes: NO_BOOKING, price: 320, tagline: "Café de especialidad y brunch todo el día." },
  { slug: "cafe-brunch-club", name: "Cafe Brunch Club", category: "Café & Brunch", image: u("photo-1495474472287-4d71bcdd2085"), includes: ALL, price: 350, tagline: "Lattes, huevos y pan de masa madre." },
  { slug: "granos-y-pan", name: "Granos & Pan", category: "Café & Brunch", image: u("photo-1509440159596-0249088772ff"), includes: NO_BOOKING, price: 300, tagline: "Tostadores y panadería de barrio." },
  { slug: "sunny-side", name: "Sunny Side", category: "Café & Brunch", image: u("photo-1482049016688-2d3e1b311543"), includes: ALL, price: 330, tagline: "Desayunos luminosos, sin prisa." },
  { slug: "cafe-lumiere", name: "Café Lumière", category: "Café & Brunch", image: u("photo-1567620905732-2d1ec7ab7445"), includes: ALL, price: 340, tagline: "Brunch francés con terraza." },
  // ── Autor & Grill ──
  { slug: "brasa-y-fuego", name: "Brasa & Fuego", category: "Autor & Grill", image: u("photo-1568901346375-23c9450c58cd"), includes: NO_BOOKING, price: 390, tagline: "Carnes a la brasa y hamburguesas de autor." },
  { slug: "maison-noir", name: "Maison Noir", category: "Autor & Grill", image: u("photo-1414235077428-338989a2e8c0"), includes: ALL, price: 690, tagline: "Alta cocina y menús degustación." },
  { slug: "autor-12", name: "Autor 12", category: "Autor & Grill", image: u("photo-1544025162-d76694265947"), includes: ALL, price: 620, tagline: "Doce pases, una sola mesa de chef." },
  { slug: "fuego-negro", name: "Fuego Negro", category: "Autor & Grill", image: u("photo-1558030006-450675393462"), includes: ALL, price: 480, tagline: "Parrilla de carbón y maduraciones." },
  { slug: "ember-grill", name: "Ember Grill", category: "Autor & Grill", image: u("photo-1555939594-58d7cb561ad1"), includes: NO_BOOKING, price: 410, tagline: "Brasas abiertas y producto de mercado." },
];

export const getSite = (slug: string) => SITES.find((s) => s.slug === slug);
