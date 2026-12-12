// Paletas de color de los bloques de Artefactos (mismos valores que public/artefactos/paletas.js).
// Juego 1 · p: principal (títulos, botones, acentos) + bg: fondo/superficie.
// Juego 2 · p: principal + s: secundario que tiñe fondos y detalles (bg es su tono oscuro).
export interface Paleta { id: string; nombre: string; juego: 1 | 2; p: string; bg: string; s?: string }

export const PALETAS: Paleta[] = [
  { id: "rubi", nombre: "Rojo Rubí", p: "#B91C1C", bg: "#120E0E", juego: 1 },
  { id: "esmeralda", nombre: "Verde Esmeralda", p: "#10B981", bg: "#0C1411", juego: 1 },
  { id: "ambar", nombre: "Ámbar Dorado", p: "#F59E0B", bg: "#15120C", juego: 1 },
  { id: "cobalto", nombre: "Azul Cobalto", p: "#3B82F6", bg: "#0B101B", juego: 1 },
  { id: "frambuesa", nombre: "Frambuesa Intenso", p: "#E11D48", bg: "#150D12", juego: 1 },
  { id: "esmeralda-beige", nombre: "Esmeralda + Beige cálido", p: "#059669", s: "#F5E6C8", bg: "#1E1C18", juego: 2 },
  { id: "dorado-rojo", nombre: "Dorado + Rojo intenso", p: "#EAB308", s: "#DC2626", bg: "#2C0E10", juego: 2 },
  { id: "turquesa-coral", nombre: "Turquesa + Coral", p: "#06B6D4", s: "#FB7185", bg: "#2C181D", juego: 2 },
  { id: "morado-lima", nombre: "Morado vivo + Lima", p: "#9333EA", s: "#A3E635", bg: "#1C2411", juego: 2 },
  { id: "mandarina-azul", nombre: "Naranja mandarina + Azul rey", p: "#F97316", s: "#2563EB", bg: "#0F1A34", juego: 2 },
];

export const JUEGOS: { juego: 1 | 2; label: string }[] = [
  { juego: 1, label: "Fondos oscuros" },
  { juego: 2, label: "Bicolor" },
];
