// Catálogo de webs exclusivas. Cada una es una pieza única (se vende una sola vez).

export const CATEGORIES = ["Italiano", "Asiático", "Postres", "Café & Brunch", "Urbano"] as const;
export type Category = (typeof CATEGORIES)[number];

/** Slug de URL de una categoría: "Café & Brunch" → "cafe-brunch". */
export const categorySlug = (c: Category) =>
  c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getCategory = (slug: string) => CATEGORIES.find((c) => categorySlug(c) === slug);

/**
 * Portada de cada categoría en el carrusel principal: captura horizontal (960×600, JPEG ligero) de una web real de public/webs.
 * Italiano: ruota-pizzeria · Asiático: cuvee-omakase · Postres: cuvee-postres · Café & Brunch: cuvee-cafe-bounce3 · Urbano: cuvee-street (Street Grill).
 */
export const CATEGORY_COVERS: Record<Category, string> = {
  Italiano: "/images/covers/italiano.jpg",
  Asiático: "/images/covers/asiatico.jpg",
  Postres: "/images/covers/postres.jpg",
  "Café & Brunch": "/images/covers/cafe-brunch.jpg",
  Urbano: "/images/covers/urbano.jpg",
};

/** Icono de línea de cada página en la vista de categoría. */
export type PageIcon = "flame" | "fork" | "pizza" | "bowl" | "chopsticks" | "berry" | "cone" | "cup" | "croissant" | "knife";

export interface CategoryPage {
  name: string;
  desc: string;
  /** URL de la web: HTML autónomo en public/webs/… o una ruta de Next.js. */
  href: string;
  icon: PageIcon;
  /** Ficha desplegable (código, precio y detalles) que se muestra a la derecha de la web en la vista de categoría. */
  ficha?: WebFicha;
}

/** Ficha técnica de una web: código #WEB-XX, precio y qué incluye. */
export interface WebFicha {
  code: string;
  price: number;
  /** Etiqueta opcional junto al precio, p. ej. "Opción base". */
  badge?: string;
  galeria: string;
  soporte: string;
  incluye: string[];
  /** Si el cliente puede añadir una sección nueva (reservas, reseñas…). Quitar secciones existentes siempre se permite. */
  permiteAgregar: boolean;
}

const MANTENIMIENTO = "mantenimiento constante";
const REDES = ["Instagram", "TikTok", "Facebook", "WhatsApp"];

/** Fichas de Italiano, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_ITALIANO = {
  ruota: { code: "WEB-01", price: 290, badge: "Opción base", galeria: "1 foto + 6 imágenes del menú (rueda de pizzas)", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Instagram", "TikTok", "Facebook", "Correo", "Mapa"], permiteAgregar: false },
  italiano: { code: "WEB-02", price: 350, galeria: "Ilustraciones animadas, sin fotos (menú sin fotos)", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Reseñas", ...REDES, "Teléfono", "Correo"], permiteAgregar: false },
  pizzeria: { code: "WEB-03", price: 420, galeria: "1 foto de portada animada (menú sin fotos)", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Pedidos a domicilio", "Uber Eats", ...REDES, "Teléfono", "Correo"], permiteAgregar: true },
  pasta: { code: "WEB-04", price: 490, badge: "Opción más completa", galeria: "9 fotos + 29 imágenes del menú", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", ...REDES, "Teléfono", "Correo"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Asiatico, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_ASIATICO = {
  omakase: { code: "WEB-01", price: 290, badge: "Opción base", galeria: "1 vídeo + 1 foto + 4 imágenes del menú", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Pedidos", "Teléfono", "Correo"], permiteAgregar: false },
  asi: { code: "WEB-02", price: 350, galeria: "6 fotos + 15 imágenes del menú", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Pedidos", ...REDES, "Teléfono", "Correo"], permiteAgregar: false },
  asia: { code: "WEB-03", price: 420, galeria: "13 fotos + 17 imágenes del menú", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", ...REDES, "Teléfono", "Correo", "Mapa"], permiteAgregar: true },
  asiatico: { code: "WEB-04", price: 490, badge: "Opción más completa", galeria: "23 fotos + 18 imágenes del menú", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Instagram", "TikTok", "Facebook", "Teléfono", "Correo"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Urbano, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_URBANO = {
  street: { code: "WEB-01", price: 290, badge: "Opción base", galeria: "2 fotos + 17 imágenes del menú", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Pedidos", "Uber Eats", "Instagram", "TikTok", "WhatsApp", "Teléfono", "Correo"], permiteAgregar: false },
  autor: { code: "WEB-02", price: 350, galeria: "Brasas animadas, sin fotos (menú sin fotos)", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Pedidos a domicilio", "Uber Eats", ...REDES, "Teléfono", "Correo"], permiteAgregar: false },
  brasas: { code: "WEB-03", price: 420, galeria: "6 fotos + 24 imágenes del menú", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Instagram", "TikTok", "Facebook", "Teléfono", "Correo"], permiteAgregar: true },
  streetfood: { code: "WEB-04", price: 490, badge: "Opción más completa", galeria: "9 fotos + 24 imágenes del menú", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Pedidos a domicilio", "Uber Eats", ...REDES, "Teléfono", "Correo", "Mapa"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Postres, asignadas por lo que ya trae cada web. */
const FICHAS_POSTRES = {
  dulce: { code: "WEB-03", price: 290, badge: "Opción base", galeria: "Imágenes del menú", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Instagram", "TikTok", "Facebook", "Contacto"], permiteAgregar: false },
  postres: { code: "WEB-04", price: 350, galeria: "Animaciones", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Todas las redes sociales", "Contacto"], permiteAgregar: false },
  fruit: { code: "WEB-01", price: 420, galeria: "Web animada y menú con fotos o animaciones", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", "Todas las redes sociales", "Correo", "Teléfono"], permiteAgregar: true },
  heladeria: { code: "WEB-02", price: 490, badge: "Opción más completa", galeria: "15 imágenes + imágenes del menú", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Todas las redes sociales", "Teléfono", "Correo"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Café & Brunch, asignadas por lo que ya trae cada web. */
const FICHAS_CAFE = {
  matin: { code: "WEB-04", price: 490, badge: "Opción más completa", galeria: "12 imágenes + imágenes del menú", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Todas las redes sociales", "Uber Eats"], permiteAgregar: true },
  brunchMatcha: { code: "WEB-01", price: 350, galeria: "8 imágenes base + imágenes de los platos del menú", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", ...REDES, "Teléfono", "Correo"], permiteAgregar: false },
  bakery: { code: "WEB-02", price: 290, badge: "Opción base", galeria: "1 animación + fotos del menú", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Teléfono", "Correo"], permiteAgregar: false },
  horno: { code: "WEB-03", price: 420, galeria: "10 imágenes", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: ["Menú", "Horarios", "Ubicación", "Reservas", ...REDES], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Webs de cada categoría (vista interna /catalogo/[categoria]). */
export const CATEGORY_PAGES: Record<Category, CategoryPage[]> = {
  Italiano: [
    // Ordenadas por precio: 290 € → 490 €.
    { name: "Pizza napoletana", desc: "Mesa giratoria de pizzas y pastas, carta y reservas.", href: "/webs/italiano/ruota-pizzeria.html", icon: "pizza", ficha: FICHAS_ITALIANO.ruota },
    { name: "Cocina italiana", desc: "Pizzería y cocina italiana nocturna con horno de leña.", href: "/webs/italiano/cuvee-italiano.html", icon: "flame", ficha: FICHAS_ITALIANO.italiano },
    { name: "Pizzería napolitana", desc: "Pizzería de barrio con masa de 48 horas y pedidos a domicilio.", href: "/webs/italiano/cuvee-pizzeria.html", icon: "pizza", ficha: FICHAS_ITALIANO.pizzeria },
    { name: "Pasta fresca", desc: "Tajarin, ravioli y pappardelle amasados a mano cada mañana.", href: "/webs/italiano/cuvee-italiano3.html", icon: "fork", ficha: FICHAS_ITALIANO.pasta },
  ],
  Asiático: [
    // Ordenadas por precio: 290 € → 490 €.
    { name: "Omakase", desc: "Barra japonesa de autor: sushi, sashimi y menú omakase.", href: "/webs/asiatico/cuvee-omakase.html", icon: "bowl", ficha: FICHAS_ASIATICO.omakase },
    { name: "Alta cocina asiática", desc: "Cocina asiática de autor, con carta y reservas.", href: "/webs/asiatico/asi.html", icon: "bowl", ficha: FICHAS_ASIATICO.asi },
    { name: "Cocina asiática", desc: "Sushi, robata y cocina de autor, con reservas en línea.", href: "/webs/asiatico/asia.html", icon: "bowl", ficha: FICHAS_ASIATICO.asia },
    { name: "Asiático", desc: "Dim sum, sushi, ramen, woks, cócteles y sake.", href: "/webs/asiatico/asiatico.html", icon: "chopsticks", ficha: FICHAS_ASIATICO.asiatico },
  ],
  Postres: [
    // Ordenadas por precio: 290 € → 490 €.
    { name: "CUVÉE Dulce", desc: "Heladería y pastelería de autor con obrador propio.", href: "/webs/postres/cuvee-dulce.html", icon: "cone", ficha: FICHAS_POSTRES.dulce },
    { name: "Postres", desc: "Bar de postres fundentes, con carta y contacto.", href: "/webs/postres/cuvee-postres.html", icon: "berry", ficha: FICHAS_POSTRES.postres },
    { name: "CUVÉE Fruit", desc: "Helados y postres fríos con fruta de temporada, sin atajos.", href: "/webs/postres/cuvee-fruit-postres2.html", icon: "berry", ficha: FICHAS_POSTRES.fruit },
    { name: "Gelateria", desc: "Helado artesanal cada mañana, sorbetes, conos y toppings.", href: "/webs/postres/cuvee-heladeria.html", icon: "cone", ficha: FICHAS_POSTRES.heladeria },
  ],
  "Café & Brunch": [
    // Ordenadas por precio: 290 € → 490 €.
    { name: "Café & Bakery", desc: "Espresso, cafés fríos, especiales y pastelería.", href: "/webs/cafe-brunch/cuvee-cafe-bounce3.html", icon: "cup", ficha: FICHAS_CAFE.bakery },
    { name: "Brunch & Matcha", desc: "Café de especialidad, matcha y bollería artesanal.", href: "/webs/cafe-brunch/brunch-matcha.html", icon: "croissant", ficha: FICHAS_CAFE.brunchMatcha },
    { name: "Horno & Brunch", desc: "Café de especialidad, horno propio y brunch sin prisa.", href: "/webs/cafe-brunch/cuvee-cafe-brunch.html", icon: "croissant", ficha: FICHAS_CAFE.horno },
    { name: "Café & Brunch", desc: "Café de especialidad y horneados artesanales.", href: "/webs/cafe-brunch/matin.html", icon: "cup", ficha: FICHAS_CAFE.matin },
  ],
  Urbano: [
    // Ordenadas por precio: 290 € → 490 €.
    { name: "Street Grill", desc: "Smash burgers, French tacos, paninis y patatas.", href: "/webs/autor-grill/cuvee-street.html", icon: "flame", ficha: FICHAS_URBANO.street },
    { name: "Cocina de autor", desc: "Cocina de autor y brasa de encina, con pedido a domicilio.", href: "/webs/autor-grill/cuvee-autor-grill.html", icon: "knife", ficha: FICHAS_URBANO.autor },
    { name: "Brasas", desc: "Cortes madurados y cocina de autor al fuego vivo.", href: "/webs/autor-grill/cuvee-brasas-fuego.html", icon: "flame", ficha: FICHAS_URBANO.brasas },
    { name: "Street food", desc: "Tacos, kebabs y burritos para llevar.", href: "/webs/autor-grill/cuvee-street-food.html", icon: "flame", ficha: FICHAS_URBANO.streetfood },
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
