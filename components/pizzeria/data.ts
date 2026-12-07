// Contenido de ejemplo de la pizzería (sección Italiano de CUVÉE).

export interface Pizza {
  id: string;
  name: string;
  price: number;
  image: string;
  ingredients: string[];
  /** Ingredientes que flotan alrededor de la pizza cuando está seleccionada (claves de ING). */
  floaters: string[];
}

export interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
}

const img = (f: string) => `/images/pizzas/${f}.webp`;

export const PIZZAS: Pizza[] = [
  { id: "p1", name: "Margherita", price: 11.5, image: img("margherita"),
    ingredients: ["Tomate San Marzano DOP", "Mozzarella fior di latte", "Albahaca fresca", "Aceite de oliva virgen extra"],
    floaters: ["basil", "mozz", "cherry", "basil", "mozz", "cherry"] },
  { id: "p2", name: "Marinara", price: 9.5, image: img("marinara"),
    ingredients: ["Tomate San Marzano DOP", "Ajo laminado", "Orégano de montaña", "Albahaca fresca", "Aceite de oliva"],
    floaters: ["garlic", "oreg", "tomato", "garlic", "oreg", "oreg"] },
  { id: "p3", name: "Diavola", price: 13.5, image: img("diavola"),
    ingredients: ["Tomate San Marzano DOP", "Mozzarella fior di latte", "Salami picante italiano", "Aceite de chile"],
    floaters: ["pep", "chili", "flakes", "pep", "chili", "pep"] },
  { id: "p4", name: "Quattro Formaggi", price: 13.9, image: img("quattro-formaggi"),
    ingredients: ["Base blanca", "Mozzarella fior di latte", "Gorgonzola DOP", "Parmesano 24 meses", "Fontina"],
    floaters: ["parm", "gorg", "corn", "parm", "corn", "gorg"] },
  { id: "p5", name: "Prosciutto e Funghi", price: 13.5, image: img("prosciutto-funghi"),
    ingredients: ["Tomate San Marzano DOP", "Mozzarella fior di latte", "Jamón cocido artesanal", "Champiñones frescos"],
    floaters: ["mush", "prosc", "herb", "mush", "prosc", "herb"] },
  { id: "p6", name: "Burrata e Prosciutto", price: 14.5, image: img("burrata-prosciutto"),
    ingredients: ["Tomate San Marzano DOP", "Burrata de Apulia", "Prosciutto curado", "Rúcula", "Tomates cherry"],
    floaters: ["ruc", "parm", "prosc", "ruc", "parm", "prosc"] },
];

export const MENU: Record<string, Dish[]> = {
  Antipasti: [
    { id: "a1", name: "Burrata pugliese", desc: "Burrata, tomate datterino, albahaca, aceite DOP", price: 12.5 },
    { id: "a2", name: "Arancini de ragú", desc: "Arroz, ragú de ternera, mozzarella, guisantes", price: 8.5 },
    { id: "a3", name: "Frittatina di pasta", desc: "Bucatini, bechamel, jamón, provola", price: 7.5 },
    { id: "a4", name: "Tagliere salumi", desc: "Prosciutto, mortadela, salame, grissini", price: 15 },
    { id: "a5", name: "Caprese di bufala", desc: "Mozzarella de búfala, tomate corazón, albahaca", price: 11.5 },
    { id: "a6", name: "Montanara", desc: "Masa frita al horno, tomate, parmesano", price: 8 },
  ],
  Pizzas: [
    ...PIZZAS.map((p) => ({ id: p.id, name: p.name, desc: p.ingredients.join(", "), price: p.price })),
    { id: "p7", name: "Calzone al forno", desc: "Ricotta, salami, mozzarella, tomate", price: 13 },
  ],
  Postres: [
    { id: "d1", name: "Tiramisù", desc: "Mascarpone, café espresso, savoiardi, cacao", price: 6.5 },
    { id: "d2", name: "Panna cotta", desc: "Nata, vainilla de Tahití, coulis de frutos rojos", price: 6 },
    { id: "d3", name: "Cannolo siciliano", desc: "Ricotta dulce, pistacho, chocolate", price: 6.5 },
    { id: "d4", name: "Affogato al caffè", desc: "Helado de fior di latte, espresso", price: 5.5 },
  ],
  "Bebidas y vinos": [
    { id: "b1", name: "Aperol Spritz", desc: "Aperol, prosecco, soda, naranja", price: 8 },
    { id: "b2", name: "Primitivo di Manduria", desc: "Copa · Apulia, tinto, 14 %", price: 6.5 },
    { id: "b3", name: "Vermentino", desc: "Copa · Cerdeña, blanco fresco", price: 6 },
    { id: "b4", name: "Birra Moretti", desc: "Botella 33 cl", price: 4 },
    { id: "b5", name: "San Pellegrino", desc: "Agua con gas 75 cl", price: 3.5 },
    { id: "b6", name: "Limonata siciliana", desc: "Limón de Sicilia, gaseosa", price: 3.8 },
  ],
};

/** Todos los platos por id (para el pedido). */
export const DISHES: Record<string, Dish> = Object.fromEntries(Object.values(MENU).flat().map((d) => [d.id, d]));

export const eur = (n: number) => n.toFixed(2).replace(".", ",") + " €";
