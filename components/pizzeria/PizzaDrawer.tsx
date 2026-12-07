"use client";

import { useEffect, useRef } from "react";
import { PIZZAS, eur } from "./data";

/** Panel lateral derecho del botón MÁS: nombre, imagen, precio e ingredientes de la pizza. */
export default function PizzaDrawer({ index, open, onClose }: { index: number; open: boolean; onClose: () => void }) {
  const x = PIZZAS[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) closeRef.current?.focus({ preventScroll: true }); }, [open, index]);

  return (
    <aside className={`panel${open ? " on" : ""}`} aria-hidden={!open} aria-label="Detalle de pizza" role="dialog" inert={!open}>
      <button ref={closeRef} type="button" className="x" aria-label="Cerrar" onClick={onClose}>&times;</button>
      <div className="d-img">
        <div className="plate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={x.image} alt={`Pizza ${x.name}`} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
        </div>
      </div>
      <div className="d-body">
        <h2>{x.name}</h2>
        <div className="d-price">{eur(x.price)}</div>
        <div className="tags">
          {x.ingredients.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
    </aside>
  );
}
