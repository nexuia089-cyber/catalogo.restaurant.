// Registro de "Artefactos & Componentes": bloques reutilizables de web agrupados por categoría.
// Para añadir un bloque nuevo a una categoría, basta con añadir una entrada a `items` del grupo:
// aparece a la vez en la sección de /catalogo y en el espacio de su categoría (/catalogo/artefactos/<slug>).
// Cada bloque es un HTML independiente en public/artefactos/<carpeta>/, con las mismas carpetas que
// Documents\\cuvee-carpeta del usuario: portadas, menus, ubicacion, reservas y reseñas.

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
      { letter: "A", title: "Portada · Minimalista / Foto dividida", variant: "A", sketch: "split", desc: "Foto a un lado, titular y botones al otro.", href: "/artefactos/portadas/portada-a-foto-dividida.html" },
      { letter: "B", title: "Portada · Tipografía bold & vídeo", variant: "B", sketch: "bold", desc: "Titular gigante sobre vídeo o foto a pantalla completa.", href: "/artefactos/portadas/portada-b-tipografia-video.html" },
    ],
  },
  {
    id: "menu-carta", label: "Menú y Carta", tab: "Menú y Carta",
    intro: "Cómo se presenta la carta: platos con foto o lista editorial con precios.",
    items: [
      { letter: "A", title: "Menú · Tarjetas visuales", variant: "A", sketch: "cards", desc: "Platos en tarjetas con foto, nombre y precio.", href: "/artefactos/menus/menu-a-tarjetas-visuales.html" },
      { letter: "B", title: "Menú · Lista clásica editorial", variant: "B", sketch: "list", desc: "Carta a dos columnas, sin fotos, con secciones.", href: "/artefactos/menus/menu-b-lista-editorial.html" },
    ],
  },
  {
    id: "horarios-ubicacion-redes", label: "Horarios, Ubicación y Redes", tab: "Horarios, Ubicación y Redes",
    intro: "Cuándo abres, dónde estás y dónde seguirte: horarios, mapa y redes sociales.",
    items: [
      { letter: "A", title: "Ubicación · Mapa con datos", variant: "A", sketch: "map", desc: "Mapa grande con dirección, horario y botón de ruta.", href: "/artefactos/ubicacion/ubicacion-a-mapa-con-datos.html" },
      { letter: "B", title: "Horarios & mapa compacto", variant: "B", sketch: "compact", desc: "Horarios destacados junto a un mapa pequeño.", href: "/artefactos/ubicacion/ubicacion-b-horarios-y-mapa-compacto.html" },
      { letter: "C", title: "Redes · Pie de página", variant: "C", sketch: "footer", desc: "Cierre con contacto, dirección e iconos sociales.", href: "/artefactos/ubicacion/ubicacion-c-redes-pie-de-pagina.html" },
    ],
  },
  {
    id: "reservas", label: "Reservas", tab: "Reservas",
    intro: "Que reservar sea fácil: formulario directo o selección de día y hora.",
    items: [
      { letter: "A", title: "Reservas · Formulario & contacto", variant: "A", sketch: "form", desc: "Formulario de reserva con accesos a teléfono y redes.", href: "/artefactos/reservas/reservas-a-formulario-y-contacto.html" },
      { letter: "B", title: "Reservas · Calendario y horas", variant: "B", sketch: "slots", desc: "Elige día, hora y comensales en un solo paso.", href: "/artefactos/reservas/reservas-b-calendario-y-horas.html" },
    ],
  },
  {
    id: "resenas", label: "Reseñas", tab: "Reseñas",
    intro: "Lo que dicen tus clientes: valoraciones y opiniones que generan confianza.",
    items: [
      { letter: "A", title: "Reseñas · Tarjetas de opiniones", variant: "A", sketch: "reviews", desc: "Opiniones con estrellas, nombre y fecha.", href: "/artefactos/reseñas/resenas-a-tarjetas-de-opiniones.html" },
      { letter: "B", title: "Reseñas · Puntuación destacada", variant: "B", sketch: "rating", desc: "Nota media grande con una cita destacada.", href: "/artefactos/reseñas/resenas-b-puntuacion-destacada.html" },
    ],
  },
];

export const getArtifactGroup = (id: string) => ARTIFACT_GROUPS.find((g) => g.id === id);
export const artifactGroupHref = (id: GroupId) => `/catalogo/artefactos/${id}`;
