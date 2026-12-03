// Persistencia de ventas en localStorage. Cada web es única: una vez vendida,
// su slug queda registrado y desaparece del catálogo.
export const STORAGE_KEY = "sold-sites";
export const SALES_EVENT = "sales-changed";

export interface SaleRecord {
  slug: string;
  restaurant: string;
  phone: string;
  date: string;
}

export function readSales(): SaleRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as SaleRecord[]) : [];
  } catch {
    return [];
  }
}

/** Guarda la venta y avisa a todos los componentes montados (catálogo en vivo). */
export function addSale(sale: Omit<SaleRecord, "date">) {
  const sales = readSales().filter((s) => s.slug !== sale.slug);
  sales.push({ ...sale, date: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
  window.dispatchEvent(new Event(SALES_EVENT));
}

export function clearSales() {
  localStorage.clear();
  window.dispatchEvent(new Event(SALES_EVENT));
}

/** Suscripción a cambios: misma pestaña (evento propio) y otras pestañas (storage). */
export function subscribeSales(cb: () => void) {
  window.addEventListener(SALES_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(SALES_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
