"use client";

import { RotateCcw } from "lucide-react";
import { clearSales } from "@/lib/sales";

export default function RestoreButton() {
  return (
    <button onClick={clearSales} className="inline-flex items-center gap-1.5 text-xs text-stone-600 transition hover:text-stone-300">
      <RotateCcw size={12} /> Restaurar Catálogo (Demo)
    </button>
  );
}
