// Ingredientes que salen volando de la pizza activa: recortes fotográficos reales de cada pizza
// (public/images/pizzas/ingredientes). Una fila por pizza, en el mismo orden que PIZZAS.

export interface Ingredient { src: string; w: number; h: number }

export const ING: Ingredient[][] = [
  [{src: "/images/pizzas/ingredientes/p1-1.webp", w: 239, h: 213}, {src: "/images/pizzas/ingredientes/p1-2.webp", w: 239, h: 217}, {src: "/images/pizzas/ingredientes/p1-3.webp", w: 129, h: 240}, {src: "/images/pizzas/ingredientes/p1-4.webp", w: 203, h: 240}, {src: "/images/pizzas/ingredientes/p1-5.webp", w: 229, h: 240}, {src: "/images/pizzas/ingredientes/p1-6.webp", w: 160, h: 240}],
  [{src: "/images/pizzas/ingredientes/p2-1.webp", w: 208, h: 240}, {src: "/images/pizzas/ingredientes/p2-2.webp", w: 123, h: 240}, {src: "/images/pizzas/ingredientes/p2-3.webp", w: 194, h: 240}, {src: "/images/pizzas/ingredientes/p2-4.webp", w: 143, h: 240}, {src: "/images/pizzas/ingredientes/p2-5.webp", w: 202, h: 240}],
  [{src: "/images/pizzas/ingredientes/p3-1.webp", w: 240, h: 240}, {src: "/images/pizzas/ingredientes/p3-2.webp", w: 240, h: 240}, {src: "/images/pizzas/ingredientes/p3-3.webp", w: 240, h: 240}, {src: "/images/pizzas/ingredientes/p3-4.webp", w: 240, h: 240}, {src: "/images/pizzas/ingredientes/p3-5.webp", w: 240, h: 187}, {src: "/images/pizzas/ingredientes/p3-6.webp", w: 240, h: 184}],
  [{src: "/images/pizzas/ingredientes/p4-1.webp", w: 240, h: 175}, {src: "/images/pizzas/ingredientes/p4-2.webp", w: 240, h: 147}, {src: "/images/pizzas/ingredientes/p4-3.webp", w: 172, h: 240}, {src: "/images/pizzas/ingredientes/p4-4.webp", w: 202, h: 240}, {src: "/images/pizzas/ingredientes/p4-5.webp", w: 213, h: 240}],
  [{src: "/images/pizzas/ingredientes/p5-1.webp", w: 240, h: 162}, {src: "/images/pizzas/ingredientes/p5-2.webp", w: 239, h: 220}, {src: "/images/pizzas/ingredientes/p5-3.webp", w: 239, h: 219}, {src: "/images/pizzas/ingredientes/p5-4.webp", w: 108, h: 240}, {src: "/images/pizzas/ingredientes/p5-5.webp", w: 217, h: 240}],
  [{src: "/images/pizzas/ingredientes/p6-1.webp", w: 192, h: 240}, {src: "/images/pizzas/ingredientes/p6-2.webp", w: 223, h: 240}, {src: "/images/pizzas/ingredientes/p6-3.webp", w: 198, h: 240}, {src: "/images/pizzas/ingredientes/p6-4.webp", w: 239, h: 221}, {src: "/images/pizzas/ingredientes/p6-5.webp", w: 173, h: 240}, {src: "/images/pizzas/ingredientes/p6-6.webp", w: 172, h: 240}],
];

/** Posiciones (en % de la zona de ingredientes), tamaño relativo a la pizza, giro, desenfoque y flotación de cada ingrediente. */
export const SPOTS = [
  { x: 24, y: 38, s: 0.3, r: -28, b: 0, d: 7.4, dl: -1.2, dx: 9, dy: -14, rr: 7, dir: "alternate" },
  { x: 39, y: 11, s: 0.19, r: 42, b: 1.3, d: 5.6, dl: -3.1, dx: -7, dy: 10, rr: -9, dir: "alternate-reverse" },
  { x: 67, y: 8, s: 0.27, r: 112, b: 0, d: 8.8, dl: -0.4, dx: 12, dy: 9, rr: 5, dir: "alternate" },
  { x: 86, y: 42, s: 0.17, r: -72, b: 1.6, d: 6.3, dl: -2.2, dx: -10, dy: -12, rr: 11, dir: "alternate-reverse" },
  { x: 76, y: 80, s: 0.29, r: 163, b: 0, d: 9.6, dl: -4.5, dx: -8, dy: -11, rr: -6, dir: "alternate" },
  { x: 29, y: 85, s: 0.2, r: -134, b: 1.1, d: 5.1, dl: -0.9, dx: 11, dy: -8, rr: 8, dir: "alternate-reverse" },
];
