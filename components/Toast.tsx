"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  return (
    <div
      role="status"
      className="animate-toast fixed right-4 top-4 z-[60] flex max-w-sm items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-950/95 p-4 shadow-2xl"
    >
      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-400" size={20} />
      <p className="text-sm text-emerald-50">{message}</p>
      <button onClick={onClose} aria-label="Cerrar notificación" className="text-emerald-300">
        <X size={16} />
      </button>
    </div>
  );
}
