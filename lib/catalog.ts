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

/**
 * Demo en vivo de cada categoría en el carrusel principal: la misma web cuya captura sirve de portada,
 * más la frase que la presenta como sitio web adaptable.
 */
export const CATEGORY_DEMOS: Record<Category, { href: string; tagline: string }> = {
  Italiano: { href: "/webs/italiano/ruota-pizzeria.html", tagline: "Sitio web adaptable para pizzerías, trattorias y cocina italiana" },
  Asiático: { href: "/webs/asiatico/cuvee-omakase.html", tagline: "Sitio web adaptable para sushi bars, ramen y cocina asiática" },
  Postres: { href: "/webs/postres/cuvee-postres.html", tagline: "Sitio web adaptable para heladerías, pastelerías y bares de postres" },
  "Café & Brunch": { href: "/webs/cafe-brunch/cuvee-cafe-bounce3.html", tagline: "Sitio web adaptable para cafeterías, brunch y bistrós" },
  Urbano: { href: "/webs/autor-grill/cuvee-street.html", tagline: "Sitio web adaptable para hamburgueserías, brasas y street food" },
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
  /** Resumen corto de la galería (tarjeta de resumen). */
  fotos: string;
  /** Descripción de la galería en la ficha técnica, sin cifras rígidas. */
  galeria: string;
  soporte: string;
  incluye: string[];
  /** Si el cliente puede añadir una sección nueva (reservas, reseñas…). Quitar secciones existentes siempre se permite. */
  permiteAgregar: boolean;
}

const MANTENIMIENTO = "mantenimiento constante";
/** Píldora única que agrupa teléfono, Facebook, correo, Instagram y TikTok (se pinta con sus iconos). */
export const CONTACTO = "Datos y redes de contacto";
/** Lo que incluyen todas las fichas de base. */
const BASE = ["Menú", "Horarios", "Ubicación", CONTACTO];

/** Fichas de Italiano, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_ITALIANO = {
  italiano: { code: "WEB-02", price: 300, badge: "Opción base", fotos: "Ilustración animada y carta visual", galeria: "Portada con ilustración animada y carta visual; se puede completar con fotografía de platos.", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: [...BASE, "WhatsApp"], permiteAgregar: false },
  pasta: { code: "WEB-04", price: 420, badge: "Opción estándar", fotos: "Galería visual y fotografía de platos", galeria: "Galería visual con fotografía de platos y carta, seleccionada para reflejar el carácter de tu cocina.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "WhatsApp"], permiteAgregar: false },
  pizzeria: { code: "WEB-03", price: 540, badge: "Opción avanzada", fotos: "Galería curada de platos y espacios", galeria: "Portada fotográfica animada y galería curada de platos, carta y espacios del local.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "Pedidos y delivery (Uber Eats, Deliveroo)", "WhatsApp"], permiteAgregar: true },
  ruota: { code: "WEB-01", price: 650, badge: "Opción integral", fotos: "Galería integral de platos y espacios", galeria: "Carta giratoria con fotografía de las pizzas y galería integral de platos, espacios y ambiente, sin límite rígido de imágenes.", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "Reseñas", "Pedidos y delivery (Uber Eats, Deliveroo)", "Mapa", "WhatsApp"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Asiatico, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_ASIATICO = {
  omakase: { code: "WEB-01", price: 290, badge: "Opción base", fotos: "Vídeo y fotografía de platos", galeria: "Vídeo de portada y fotografía de los platos de la carta.", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: [...BASE, "Pedidos y delivery (Uber Eats, Deliveroo)"], permiteAgregar: false },
  asi: { code: "WEB-02", price: 350, fotos: "Galería visual y fotografía de platos", galeria: "Galería visual con fotografía de platos y carta, seleccionada para reflejar el carácter de tu cocina.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Pedidos y delivery (Uber Eats, Deliveroo)", "WhatsApp"], permiteAgregar: false },
  asia: { code: "WEB-03", price: 420, fotos: "Galería curada de platos y espacios", galeria: "Galería curada de platos, carta y espacios del local, pensada para transmitir la experiencia completa.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "Mapa", "WhatsApp"], permiteAgregar: true },
  asiatico: { code: "WEB-04", price: 490, badge: "Opción más completa", fotos: "Galería integral de platos y espacios", galeria: "Galería integral y curada de platos, carta, espacios y ambiente, sin límite rígido de imágenes.", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Urbano, según fotos, menú, redes, contacto y reservas de cada web (de más sencilla a más completa). */
const FICHAS_URBANO = {
  streetfood: { code: "WEB-04", price: 320, badge: "Opción base", fotos: "Fotografía de platos y carta", galeria: "Fotografía de los platos y de la carta, cuidada y lista para presentar tu propuesta con claridad.", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: [...BASE, "WhatsApp"], permiteAgregar: false },
  street: { code: "WEB-01", price: 380, badge: "Opción estándar", fotos: "Galería visual y fotografía de platos", galeria: "Galería visual con fotografía de platos y carta, seleccionada para reflejar el carácter de tu cocina.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Pedidos y delivery (Uber Eats, Deliveroo)", "WhatsApp"], permiteAgregar: false },
  autor: { code: "WEB-02", price: 490, badge: "Opción avanzada", fotos: "Animación de brasas y carta visual", galeria: "Portada con animación de brasas, carta visual y galería curada de platos y espacios.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "Pedidos y delivery (Uber Eats, Deliveroo)", "WhatsApp"], permiteAgregar: true },
  brasas: { code: "WEB-03", price: 620, badge: "Opción integral", fotos: "Galería integral de platos y espacios", galeria: "Galería integral y curada de platos, carta, espacios y ambiente, sin límite rígido de imágenes.", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "Reseñas", "Pedidos y delivery (Uber Eats, Deliveroo)", "Mapa", "WhatsApp"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Postres, asignadas por lo que ya trae cada web. */
const FICHAS_POSTRES = {
  dulce: { code: "WEB-03", price: 290, badge: "Opción base", fotos: "Fotografía de platos y carta", galeria: "Fotografía de los platos y de la carta, cuidada y lista para presentar tu propuesta con claridad.", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: [...BASE], permiteAgregar: false },
  postres: { code: "WEB-04", price: 350, fotos: "Animaciones y carta visual", galeria: "Animaciones en la portada y carta visual con fotografía de platos.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "WhatsApp"], permiteAgregar: false },
  fruit: { code: "WEB-01", price: 420, fotos: "Web animada y fotografía de platos", galeria: "Web animada y carta con fotografía o animación de cada plato.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "WhatsApp"], permiteAgregar: true },
  heladeria: { code: "WEB-02", price: 490, badge: "Opción más completa", fotos: "Galería integral de platos y espacios", galeria: "Galería integral y curada de platos, carta, espacios y ambiente, sin límite rígido de imágenes.", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "WhatsApp"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Fichas de Café & Brunch, asignadas por lo que ya trae cada web. */
const FICHAS_CAFE = {
  matin: { code: "WEB-04", price: 490, badge: "Opción más completa", fotos: "Galería integral de platos y espacios", galeria: "Galería integral y curada de platos, carta, espacios y ambiente, sin límite rígido de imágenes.", soporte: `3 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Pedidos y delivery (Uber Eats, Deliveroo)", "WhatsApp"], permiteAgregar: true },
  brunchMatcha: { code: "WEB-01", price: 350, fotos: "Galería visual y fotografía de platos", galeria: "Galería visual con fotografía de platos y carta, seleccionada para reflejar el carácter de tu cocina.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "WhatsApp"], permiteAgregar: false },
  bakery: { code: "WEB-02", price: 290, badge: "Opción base", fotos: "Animación y fotografía de carta", galeria: "Animación de portada y fotografía de los platos de la carta.", soporte: `1 actualización gratuita cuando sea requerida + ${MANTENIMIENTO}`, incluye: [...BASE], permiteAgregar: false },
  horno: { code: "WEB-03", price: 420, fotos: "Galería curada de platos y espacios", galeria: "Galería curada de platos, carta y espacios del local, pensada para transmitir la experiencia completa.", soporte: `2 actualizaciones gratuitas cuando sean requeridas + ${MANTENIMIENTO}`, incluye: [...BASE, "Reservas", "WhatsApp"], permiteAgregar: true },
} satisfies Record<string, WebFicha>;

/** Webs de cada categoría (vista interna /catalogo/[categoria]). */
export const CATEGORY_PAGES: Record<Category, CategoryPage[]> = {
  Italiano: [
    // Ordenadas por precio: 300 € → 650 €.
    { name: "Cocina italiana", desc: "Pizzería y cocina italiana nocturna con horno de leña.", href: "/webs/italiano/cuvee-italiano.html", icon: "flame", ficha: FICHAS_ITALIANO.italiano },
    { name: "Pasta fresca", desc: "Tajarin, ravioli y pappardelle amasados a mano cada mañana.", href: "/webs/italiano/cuvee-italiano3.html", icon: "fork", ficha: FICHAS_ITALIANO.pasta },
    { name: "Pizzería napolitana", desc: "Pizzería de barrio con masa de 48 horas y pedidos a domicilio.", href: "/webs/italiano/cuvee-pizzeria.html", icon: "pizza", ficha: FICHAS_ITALIANO.pizzeria },
    { name: "Pizza napoletana", desc: "Mesa giratoria de pizzas y pastas, carta y reservas.", href: "/webs/italiano/ruota-pizzeria.html", icon: "pizza", ficha: FICHAS_ITALIANO.ruota },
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
    // Ordenadas por precio: 320 € → 620 €.
    { name: "Street food", desc: "Tacos, kebabs y burritos para llevar.", href: "/webs/autor-grill/cuvee-street-food.html", icon: "flame", ficha: FICHAS_URBANO.streetfood },
    { name: "Street Grill", desc: "Smash burgers, French tacos, paninis y patatas.", href: "/webs/autor-grill/cuvee-street.html", icon: "flame", ficha: FICHAS_URBANO.street },
    { name: "Cocina de autor", desc: "Cocina de autor y brasa de encina, con pedido a domicilio.", href: "/webs/autor-grill/cuvee-autor-grill.html", icon: "knife", ficha: FICHAS_URBANO.autor },
    { name: "Brasas", desc: "Cortes madurados y cocina de autor al fuego vivo.", href: "/webs/autor-grill/cuvee-brasas-fuego.html", icon: "flame", ficha: FICHAS_URBANO.brasas },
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
