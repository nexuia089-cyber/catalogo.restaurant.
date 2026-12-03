export type Category =
  | "Pizzería"
  | "Parrilla / Burgers"
  | "Cocina Gourmet"
  | "Sushi & Asiático"
  | "Cafetería / Brunch";

export const FILTERS = [
  "Todos",
  "Pizzería",
  "Parrilla / Burgers",
  "Cocina Gourmet",
  "Sushi & Asiático",
  "Cafetería / Brunch",
] as const;

export type Filter = (typeof FILTERS)[number];

export interface Site {
  slug: string;
  name: string;
  category: Category;
  image: string;
  includes: string[];
  price: number;
  tagline: string;
}

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const SITES: Site[] = [
  {
    slug: "forno-rosso",
    name: "Forno Rosso",
    category: "Pizzería",
    image: u("photo-1513104890138-7c749659a591"),
    includes: ["Menú digital", "Reservas", "Mapa", "Contacto"],
    price: 490,
    tagline: "Pizza al horno de leña, tradición napolitana.",
  },
  {
    slug: "brasa-y-fuego",
    name: "Brasa & Fuego",
    category: "Parrilla / Burgers",
    image: u("photo-1568901346375-23c9450c58cd"),
    includes: ["Menú digital", "Mapa", "Contacto"],
    price: 390,
    tagline: "Carnes a la brasa y hamburguesas de autor.",
  },
  {
    slug: "maison-noir",
    name: "Maison Noir",
    category: "Cocina Gourmet",
    image: u("photo-1414235077428-338989a2e8c0"),
    includes: ["Menú digital", "Reservas", "Mapa", "Contacto"],
    price: 690,
    tagline: "Alta cocina y menús degustación.",
  },
  {
    slug: "sakura-omakase",
    name: "Sakura Omakase",
    category: "Sushi & Asiático",
    image: u("photo-1579871494447-9811cf80d66c"),
    includes: ["Menú digital", "Reservas", "Contacto"],
    price: 540,
    tagline: "Sushi artesanal y experiencia omakase.",
  },
  {
    slug: "aroma-brunch",
    name: "Aroma Brunch",
    category: "Cafetería / Brunch",
    image: u("photo-1554118811-1e0d58224f24"),
    includes: ["Menú digital", "Mapa", "Contacto"],
    price: 320,
    tagline: "Café de especialidad y brunch todo el día.",
  },
  {
    slug: "trattoria-luna",
    name: "Trattoria Luna",
    category: "Pizzería",
    image: u("photo-1590947132387-155cc02f3212"),
    includes: ["Menú digital", "Reservas", "Mapa", "Contacto"],
    price: 450,
    tagline: "Pizza y pasta fresca con alma italiana.",
  },
];

export const getSite = (slug: string) => SITES.find((s) => s.slug === slug);
