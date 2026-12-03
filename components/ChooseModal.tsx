"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Site } from "@/lib/catalog";

interface Props {
  site: Site;
  onClose: () => void;
  onConfirm: (data: { restaurant: string; phone: string }) => void;
}

/** Modal "Elegir esta Web": se usa tanto en el catálogo como en la página de demo. */
export default function ChooseModal({ site, onClose, onConfirm }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onConfirm({ restaurant: name.trim(), phone: phone.trim() });
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-md rounded-2xl border border-ruby/40 bg-[#120a0b] p-8"
      >
        <button type="button" onClick={onClose} aria-label="Cerrar" className="absolute right-4 top-4 text-stone-400 hover:text-white">
          <X size={20} />
        </button>
        <h3 id="modal-title" className="font-serif text-2xl text-cream">
          Elegir «{site.name}»
        </h3>
        <p className="mt-1 text-sm text-stone-400">Esta web es única: una vez confirmada, será solo tuya.</p>
        <label className="mt-6 block text-sm text-stone-300">
          Nombre del restaurante
          <input
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-ruby"
          />
        </label>
        <label className="mt-4 block text-sm text-stone-300">
          Teléfono / WhatsApp
          <input
            required
            type="tel"
            minLength={6}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2.5 outline-none focus:border-ruby"
          />
        </label>
        <button type="submit" className="mt-7 w-full rounded-lg bg-cream py-3 font-semibold text-ruby-deep transition hover:opacity-90">
          Confirmar selección
        </button>
      </form>
    </div>
  );
}
