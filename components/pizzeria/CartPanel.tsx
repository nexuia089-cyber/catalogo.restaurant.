"use client";

import { useState } from "react";
import { DISHES, eur } from "./data";

export type Cart = Record<string, number>;

interface Props {
  open: boolean;
  cart: Cart;
  setCart: (fn: (c: Cart) => Cart) => void;
  onClose: () => void;
}

/** Panel lateral del pedido: cantidades, total y confirmación. */
export default function CartPanel({ open, cart, setCart, onClose }: Props) {
  const [done, setDone] = useState<string | null>(null);
  const ids = Object.keys(cart);
  const total = ids.reduce((s, id) => s + DISHES[id].price * cart[id], 0);

  const change = (id: string, d: number | "del") =>
    setCart((c) => {
      const next = { ...c };
      if (d === "del") delete next[id];
      else if ((next[id] = (next[id] ?? 0) + d) <= 0) delete next[id];
      return next;
    });

  const close = () => { onClose(); setDone(null); };

  return (
    <aside className={`panel${open ? " on" : ""}`} aria-hidden={!open} aria-label="Pedido" role="dialog" inert={!open}>
      <button type="button" className="x" aria-label="Cerrar" onClick={close}>&times;</button>
      <div className="c-head"><span className="label">Tu selección</span><h2>Pedido</h2></div>
      <div className="c-list">
        {done ? (
          <div className="okmsg">
            <div className="tick">&#10003;</div>
            <h3>Pedido confirmado</h3>
            <p>Gracias. Estamos encendiendo el horno. Total: {done}. Tiempo estimado: 25 min.</p>
            <button type="button" className="btn btn-ghost" onClick={close}>Cerrar</button>
          </div>
        ) : ids.length ? (
          ids.map((id) => {
            const x = DISHES[id], q = cart[id];
            return (
              <div className="ci" key={id}>
                <div>
                  <b>{x.name}</b>
                  <div className="qty">
                    <button type="button" aria-label="Restar" onClick={() => change(id, -1)}>&minus;</button>
                    <span>{q}</span>
                    <button type="button" aria-label="Sumar" onClick={() => change(id, 1)}>+</button>
                  </div>
                </div>
                <div className="p">{eur(x.price * q)}</div>
                <span />
                <button type="button" className="del" onClick={() => change(id, "del")}>Eliminar</button>
              </div>
            );
          })
        ) : (
          <p className="empty">Tu pedido está vacío.<br />Elige algo de la carta.</p>
        )}
      </div>
      <div className="c-foot">
        <div className="total"><span className="label">Total</span><span>{eur(total)}</span></div>
        <button
          type="button"
          className="btn btn-solid"
          disabled={!ids.length}
          onClick={() => { setDone(eur(total)); setCart(() => ({})); }}
        >
          Confirmar pedido
        </button>
      </div>
    </aside>
  );
}
