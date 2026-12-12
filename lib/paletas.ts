// Paletas de color de las portadas web (mismos valores que public/artefactos/portadas/paletas.js).
// p: principal (títulos, botones, acentos) · bg: fondo/superficie.
export interface Paleta { id: string; nombre: string; p: string; bg: string }

export const PALETAS: Paleta[] = [
  { id: "rubi", nombre: "Rojo Rubí", p: "#B91C1C", bg: "#120E0E" },
  { id: "esmeralda", nombre: "Verde Esmeralda", p: "#10B981", bg: "#0C1411" },
  { id: "ambar", nombre: "Ámbar Dorado", p: "#F59E0B", bg: "#15120C" },
  { id: "cobalto", nombre: "Azul Cobalto", p: "#3B82F6", bg: "#0B101B" },
  { id: "frambuesa", nombre: "Frambuesa Intenso", p: "#E11D48", bg: "#150D12" },
];
