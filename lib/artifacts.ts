// Registro de "Artefactos & Componentes": bloques reutilizables de web agrupados por categoría.
// Para añadir un bloque nuevo a una categoría, basta con añadir una entrada a `items` del grupo:
// aparece a la vez en la sección de /catalogo y en el espacio de su categoría (/catalogo/artefactos/<slug>).
// Cada bloque es un HTML independiente en public/artefactos/<carpeta>/, extraído de los muestrarios de
// Documents\\cuvee-carpeta\\artefactos (cuvee-portadas, cuvee-menus, cuvee-ubicacion-horarios, cuvee-reservas, cuvee-resenas).
// Su captura (960×600) está en public/images/artefactos/<archivo>.jpg y se regenera con scripts/artifact-previews.mjs.

export type GroupId = "portadas" | "menu-carta" | "horarios-ubicacion-redes" | "reservas" | "resenas";
export type Sketch = "split" | "bold" | "cards" | "list" | "map" | "compact" | "form" | "footer" | "slots" | "reviews" | "rating";

export interface ArtifactBlock {
  /** Letra de la tarjeta dentro de su categoría (A, B, C…). También es el ancla dentro del espacio: #bloque-a. */
  letter: string;
  title: string;
  variant: string;
  /** Boceto de marcador mientras el bloque no tenga demo real. */
  sketch: Sketch;
  /** Nota corta de qué resuelve el bloque. */
  desc?: string;
  /** Demo real del bloque (HTML en public/artefactos/<carpeta>/). Si existe, el espacio lo muestra en vivo en lugar del boceto. */
  href?: string;
  /** Captura de escritorio (960×600) del bloque, para las tarjetas de /catalogo. */
  preview?: string;
  /** El bloque admite las paletas de color de lib/paletas.ts (selector bicolor en el espacio y dentro de la demo). */
  paletas?: boolean;
}

export interface ArtifactGroup {
  id: GroupId;
  /** Nombre completo (encabezado de grupo). */
  label: string;
  /** Nombre corto (pestañas). */
  tab: string;
  /** Línea de introducción del espacio de la categoría. */
  intro: string;
  items: ArtifactBlock[];
}

export const ARTIFACT_GROUPS: ArtifactGroup[] = [
  {
    id: "portadas", label: "Portadas Web", tab: "Portadas Web",
    intro: "La primera impresión: imagen, titular y llamadas a la acción para reservar o ver la carta.",
    items: [
      { letter: "A", title: "Portada · Editorial", variant: "A", sketch: "split", desc: "Composición editorial con titular serif y foto protagonista.", href: "/artefactos/portadas/cuvee-portada-editorial.html", preview: "/images/artefactos/cuvee-portada-editorial.jpg", paletas: true },
      { letter: "B", title: "Portada · Foto inmersiva", variant: "B", sketch: "bold", desc: "Imagen a pantalla completa con el titular encima.", href: "/artefactos/portadas/cuvee-portada-inmersiva.html", preview: "/images/artefactos/cuvee-portada-inmersiva.jpg", paletas: true },
      { letter: "C", title: "Portada · Luz y brasas", variant: "C", sketch: "bold", desc: "Ambiente cálido con brillo de brasas y llamada a reservar.", href: "/artefactos/portadas/cuvee-portada-brasas.html", preview: "/images/artefactos/cuvee-portada-brasas.jpg", paletas: true },
      { letter: "D", title: "Portada · Carrusel de platos", variant: "D", sketch: "cards", desc: "Los platos estrella pasan uno a uno en la portada.", href: "/artefactos/portadas/cuvee-portada-carrusel.html", preview: "/images/artefactos/cuvee-portada-carrusel.jpg", paletas: true },
    ],
  },
  {
    id: "menu-carta", label: "Menú y Carta", tab: "Menú y Carta",
    intro: "Cómo se presenta la carta: toca un plato para ver ingredientes y precio.",
    items: [
      { letter: "A", title: "Menú · Vinoteca", variant: "A", sketch: "list", desc: "Carta editorial por secciones, con ficha de cada plato.", href: "/artefactos/menus/cuvee-menu-vinoteca.html", preview: "/images/artefactos/cuvee-menu-vinoteca.jpg", paletas: true },
      { letter: "B", title: "Menú · Galería viva", variant: "B", sketch: "cards", desc: "Platos en galería con categorías y plato destacado.", href: "/artefactos/menus/cuvee-menu-galeria.html", preview: "/images/artefactos/cuvee-menu-galeria.jpg", paletas: true },
      { letter: "C", title: "Menú · Mesa rápida", variant: "C", sketch: "list", desc: "Lista con fotos y navegación por secciones para pedir rápido.", href: "/artefactos/menus/cuvee-menu-mesa.html", preview: "/images/artefactos/cuvee-menu-mesa.jpg", paletas: true },
      { letter: "D", title: "Menú · Neón brasa", variant: "D", sketch: "cards", desc: "Bandas horizontales con estética neón.", href: "/artefactos/menus/cuvee-menu-neon.html", preview: "/images/artefactos/cuvee-menu-neon.jpg", paletas: true },
    ],
  },
  {
    id: "horarios-ubicacion-redes", label: "Horarios, Ubicación y Redes", tab: "Horarios, Ubicación y Redes",
    intro: "Cuándo abres y dónde estás: horarios, mapa y datos de contacto.",
    items: [
      { letter: "A", title: "Ubicación · Casa editorial", variant: "A", sketch: "map", desc: "Sedes y dirección con presentación editorial.", href: "/artefactos/ubicacion-horarios/cuvee-ubicacion-editorial.html", preview: "/images/artefactos/cuvee-ubicacion-editorial.jpg", paletas: true },
      { letter: "B", title: "Horarios · Horario vivo", variant: "B", sketch: "compact", desc: "Horario semanal que marca si está abierto ahora.", href: "/artefactos/ubicacion-horarios/cuvee-ubicacion-horario.html", preview: "/images/artefactos/cuvee-ubicacion-horario.jpg", paletas: true },
      { letter: "C", title: "Ubicación · Reserva express", variant: "C", sketch: "form", desc: "Ubicación, horarios y contacto con reserva rápida.", href: "/artefactos/ubicacion-horarios/cuvee-ubicacion-reserva.html", preview: "/images/artefactos/cuvee-ubicacion-reserva.jpg", paletas: true },
      { letter: "D", title: "Ubicación · Mapa atrevido", variant: "D", sketch: "map", desc: "Mapa protagonista con la información superpuesta.", href: "/artefactos/ubicacion-horarios/cuvee-ubicacion-mapa.html", preview: "/images/artefactos/cuvee-ubicacion-mapa.jpg", paletas: true },
    ],
  },
  {
    id: "reservas", label: "Reservas", tab: "Reservas",
    intro: "Que reservar sea fácil: por pasos, por calendario, eligiendo mesa o en una frase.",
    items: [
      { letter: "A", title: "Reservas · Paso a paso", variant: "A", sketch: "form", desc: "Asistente en cuatro pasos con resumen y confirmación.", href: "/artefactos/reservas/cuvee-reserva-pasos.html", preview: "/images/artefactos/cuvee-reserva-pasos.jpg", paletas: true },
      { letter: "B", title: "Reservas · Calendario y franjas", variant: "B", sketch: "slots", desc: "Elige día en el calendario y franja horaria.", href: "/artefactos/reservas/cuvee-reserva-calendario.html", preview: "/images/artefactos/cuvee-reserva-calendario.jpg", paletas: true },
      { letter: "C", title: "Reservas · Plano del salón", variant: "C", sketch: "slots", desc: "Elige la mesa directamente en el plano.", href: "/artefactos/reservas/cuvee-reserva-plano.html", preview: "/images/artefactos/cuvee-reserva-plano.jpg", paletas: true },
      { letter: "D", title: "Reservas · Frase y ticket", variant: "D", sketch: "form", desc: "Reserva completando una frase y recibe un ticket.", href: "/artefactos/reservas/cuvee-reserva-frase.html", preview: "/images/artefactos/cuvee-reserva-frase.jpg", paletas: true },
    ],
  },
  {
    id: "resenas", label: "Reseñas", tab: "Reseñas",
    intro: "Lo que dicen tus clientes: valoraciones y opiniones que generan confianza.",
    items: [
      { letter: "A", title: "Reseñas · Muro editorial", variant: "A", sketch: "reviews", desc: "Muro de opiniones con composición editorial.", href: "/artefactos/resenas/cuvee-resenas-muro.html", preview: "/images/artefactos/cuvee-resenas-muro.jpg", paletas: true },
      { letter: "B", title: "Reseñas · Protagonista", variant: "B", sketch: "rating", desc: "Una reseña grande cada vez, en carrusel.", href: "/artefactos/resenas/cuvee-resenas-carrusel.html", preview: "/images/artefactos/cuvee-resenas-carrusel.jpg", paletas: true },
      { letter: "C", title: "Reseñas · Mosaico filtrable", variant: "C", sketch: "reviews", desc: "Mosaico de opiniones con filtros.", href: "/artefactos/resenas/cuvee-resenas-masonry.html", preview: "/images/artefactos/cuvee-resenas-masonry.jpg", paletas: true },
      { letter: "D", title: "Reseñas · Cinta y detalle", variant: "D", sketch: "rating", desc: "Cinta de reseñas en movimiento con vista de detalle.", href: "/artefactos/resenas/cuvee-resenas-cinta.html", preview: "/images/artefactos/cuvee-resenas-cinta.jpg", paletas: true },
    ],
  },
];

export const getArtifactGroup = (id: string) => ARTIFACT_GROUPS.find((g) => g.id === id);
export const artifactGroupHref = (id: GroupId) => `/catalogo/artefactos/${id}`;
