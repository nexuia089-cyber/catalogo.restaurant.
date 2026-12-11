// Registro de "Artefactos & Componentes": bloques reutilizables de web agrupados por categoría.
// Para añadir un bloque nuevo a una categoría, basta con añadir una entrada a `items` del grupo:
// aparece a la vez en la sección de /catalogo y en el espacio de su categoría (/catalogo/artefactos/<slug>).

export type GroupId = "portadas" | "menu-carta" | "ubicacion-horarios" | "contacto-redes";
export type Sketch = "split" | "bold" | "cards" | "list" | "map" | "compact" | "form" | "footer";

export interface ArtifactBlock {
  /** Letra de la tarjeta (A, B, C…). También es el ancla dentro del espacio: #bloque-a. */
  letter: string;
  title: string;
  variant: string;
  /** Boceto de marcador mientras el bloque no tenga demo real. */
  sketch: Sketch;
  /** Nota corta de qué resuelve el bloque. */
  desc?: string;
  /** Demo real del bloque (HTML en public/webs/... o ruta de Next.js). Si existe, se muestra en lugar del boceto. */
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
    id: "portadas", label: "Portadas (Hero)", tab: "Portadas (Hero)",
    intro: "La primera impresión: imagen, titular y llamadas a la acción para reservar o ver la carta.",
    items: [
      { letter: "A", title: "Portada · Minimalista / Foto dividida", variant: "A", sketch: "split", desc: "Foto a un lado, titular y botones al otro." },
      { letter: "B", title: "Portada · Tipografía bold & vídeo", variant: "B", sketch: "bold", desc: "Titular gigante sobre vídeo o foto a pantalla completa." },
    ],
  },
  {
    id: "menu-carta", label: "Menú & Carta", tab: "Menú & Carta",
    intro: "Cómo se presenta la carta: platos con foto o lista editorial con precios.",
    items: [
      { letter: "C", title: "Menú · Tarjetas visuales", variant: "A", sketch: "cards", desc: "Platos en tarjetas con foto, nombre y precio." },
      { letter: "D", title: "Menú · Lista clásica editorial", variant: "B", sketch: "list", desc: "Carta a dos columnas, sin fotos, con secciones." },
    ],
  },
  {
    id: "ubicacion-horarios", label: "Ubicación & Horarios", tab: "Ubicación & Horarios",
    intro: "Dónde estás y cuándo abres: mapa, dirección y horarios de cocina.",
    items: [
      { letter: "E", title: "Ubicación · Mapa expandido con datos", variant: "A", sketch: "map", desc: "Mapa grande con dirección, horario y botón de ruta." },
      { letter: "F", title: "Horarios & mapa compacto", variant: "B", sketch: "compact", desc: "Horarios destacados junto a un mapa pequeño." },
    ],
  },
  {
    id: "contacto-redes", label: "Contacto & Redes sociales", tab: "Contacto & Redes",
    intro: "Reservas, mensajes y redes: el cierre de la web.",
    items: [
      { letter: "G", title: "Contacto · Reservas & redes", variant: "A", sketch: "form", desc: "Formulario de reserva con accesos a redes." },
      { letter: "H", title: "Pie de página / Enlaces rápidos", variant: "B", sketch: "footer", desc: "Cierre con contacto, dirección e iconos sociales." },
    ],
  },
];

export const getArtifactGroup = (id: string) => ARTIFACT_GROUPS.find((g) => g.id === id);
export const artifactGroupHref = (id: GroupId) => `/catalogo/artefactos/${id}`;
