"use client";

import { RotateCcw } from "lucide-react";

export default function RestoreButton() {
  const restore = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("catalog-reset"));
  };
  return (
    <button
      onClick={restore}
      className="inline-flex items-center gap-1.5 text-xs text-stone-600 transition hover:text-stone-300"
    >
      <RotateCcw size={12} /> Restaurar Catálogo (Demo)
    </button>
  );
}
