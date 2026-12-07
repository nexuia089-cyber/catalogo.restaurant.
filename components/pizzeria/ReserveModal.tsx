"use client";

import { useEffect, useState } from "react";

const HOURS = ["13:00", "13:30", "14:00", "14:30", "15:00", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"];
const PEOPLE = [...Array.from({ length: 10 }, (_, i) => `${i + 1} ${i ? "personas" : "persona"}`), "Más de 10"];

/** Modal de reserva de mesa (demo: no envía nada). */
export default function ReserveModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [today, setToday] = useState("");
  const [ok, setOk] = useState<string | null>(null);

  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);
  // Al cerrar, el formulario vuelve a estar listo
  useEffect(() => { if (!open) setOk(null); }, [open]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const d = new Date(`${f.get("fecha")}T00:00`).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    setOk(`${String(f.get("nombre")).trim()}, te esperamos el ${d} a las ${f.get("hora")} (${f.get("personas")}). Te llamaremos si hace falta ajustar algo.`);
  };

  return (
    <div
      className={`modal${open ? " on" : ""}`}
      aria-hidden={!open}
      inert={!open}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="m-card" role="dialog" aria-modal="true" aria-label="Reservar mesa">
        <button type="button" className="x" aria-label="Cerrar" onClick={onClose}>&times;</button>
        {ok ? (
          <div className="okmsg">
            <div className="tick">&#10003;</div>
            <h3>Reserva confirmada</h3>
            <p>{ok}</p>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cerrar</button>
          </div>
        ) : (
          <>
            <span className="label">Mesa para ti</span>
            <h2>Reservar</h2>
            <form onSubmit={submit} key={open ? "open" : "closed"}>
              <div className="fg">
                <div className="f"><label htmlFor="rd">Fecha</label><input id="rd" name="fecha" type="date" required min={today} defaultValue={today} /></div>
                <div className="f"><label htmlFor="rh">Hora</label><select id="rh" name="hora" required>{HOURS.map((h) => <option key={h}>{h}</option>)}</select></div>
                <div className="f full"><label htmlFor="rp">Personas</label><select id="rp" name="personas">{PEOPLE.map((p) => <option key={p}>{p}</option>)}</select></div>
                <div className="f"><label htmlFor="rn">Nombre</label><input id="rn" name="nombre" type="text" required autoComplete="name" /></div>
                <div className="f"><label htmlFor="rt">Teléfono</label><input id="rt" name="telefono" type="tel" required pattern="[0-9+ ]{9,16}" autoComplete="tel" /></div>
              </div>
              <button className="btn btn-solid" type="submit">Confirmar reserva</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
