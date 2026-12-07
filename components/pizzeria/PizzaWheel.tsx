"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PIZZAS, eur } from "./data";
import { ING, SPOTS } from "./ingredients";

const N = PIZZAS.length;
const mod = (i: number) => ((i % N) + N) % N;

interface Props {
  /** true mientras hay un panel abierto: la mesa ignora rueda y teclado. */
  locked: boolean;
  /** Abre el panel lateral con el detalle de la pizza (botón MÁS o clic en la pizza). */
  onMore: (index: number) => void;
  /** Sección de la carta (botón "Ver menú"). */
  onMenu: () => void;
  /** Contenedor con el scroll de la página, para escuchar la rueda. */
  scroller: React.RefObject<HTMLDivElement | null>;
}

/** Portada de la pizzería: mesa giratoria con las 6 pizzas; los ingredientes de la pizza activa salen volando de ella. */
export default function PizzaWheel({ locked, onMore, onMenu, scroller }: Props) {
  // idx es acumulado (puede pasar de 5 o bajar de 0) para que la mesa gire siempre por el camino corto.
  const [idx, setIdx] = useState(0);
  const k = mod(idx);

  // Texto (nombre, número, precio) con un pequeño fundido al cambiar
  const [shown, setShown] = useState(0);
  const [swap, setSwap] = useState(false);
  // Ingredientes: vuelven a la pizza y desaparecen; después salen los de la nueva pizza.
  // Mientras salen, una copia de la pizza (fcover) tapa el giro para que parezca que brotan de ella.
  const [itemsK, setItemsK] = useState<number | null>(null);
  const [go, setGo] = useState(false);
  const [coverK, setCoverK] = useState(0);
  const [coverOn, setCoverOn] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    setSwap(true);
    const t1 = setTimeout(() => { setShown(k); setSwap(false); }, 260);
    return () => clearTimeout(t1);
  }, [k]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let raf = 0;
    setGo(false);
    setCoverOn(false);
    timers.push(setTimeout(() => setItemsK(null), 400));
    timers.push(setTimeout(() => {
      setCoverK(k);
      setCoverOn(true);
      setItemsK(k);
      raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setGo(true)); });
      timers.push(setTimeout(() => setCoverOn(false), 1500));
    }, first.current ? 500 : 1150));
    first.current = false;
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); };
  }, [k]);

  const stepBy = useCallback((d: number) => setIdx((i) => i + d), []);
  const toK = useCallback((target: number) => {
    setIdx((i) => {
      let d = target - mod(i);
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      return i + d;
    });
  }, []);

  const heroRef = useRef<HTMLElement>(null);

  // Rueda del ratón sobre la portada: gira la mesa (una pizza cada 750 ms)
  const lockedRef = useRef(locked);
  lockedRef.current = locked;
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (lockedRef.current) return;
      const t = e.target as Element | null;
      if (!t?.closest(".hero") || t.closest(".panel, .modal, .mnav")) return;
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(d) < 8) return;
      e.preventDefault();
      const now = Date.now();
      if (now - last < 750) return;
      last = now;
      stepBy(d > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [scroller, stepBy]);

  // Flechas del teclado mientras la portada está a la vista
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lockedRef.current) return;
      if ((e.target as Element | null)?.closest?.("input, select, textarea")) return;
      const r = heroRef.current?.getBoundingClientRect();
      if (!r || r.bottom < window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") stepBy(1);
      if (e.key === "ArrowLeft") stepBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stepBy]);

  // Arrastre / swipe horizontal
  const drag = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) moved.current = true;
    };
    const onUp = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      setDragging(false);
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepBy(dx < 0 ? 1 : -1);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
  }, [stepBy]);

  const onSlotClick = (j: number) => {
    if (moved.current) { moved.current = false; return; }
    if (j !== k) toK(j);
    onMore(j);
  };

  const p = PIZZAS[shown];

  return (
    <section className="hero" id="pizzas" ref={heroRef} style={{ padding: 0 }}>
      <div
        className={`stage${dragging ? " drag" : ""}`}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("[data-more]")) return;
          drag.current = { x: e.clientX, y: e.clientY };
          moved.current = false;
          setDragging(true);
        }}
      >
        <div className="table" style={{ "--idx": idx } as React.CSSProperties}>
          {PIZZAS.map((x, j) => (
            <div key={x.id} className={`slot${j === k ? " on" : ""}`} style={{ "--a": j * 60 } as React.CSSProperties}>
              <div className="plate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.image} alt={`Pizza ${x.name}`} draggable={false} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
              </div>
              <button type="button" className="hitarea" aria-label={`Ver detalle de ${x.name}`} onClick={() => onSlotClick(j)} />
              <button
                type="button"
                className="more"
                data-more
                tabIndex={j === k ? 0 : -1}
                onClick={(e) => { e.stopPropagation(); moved.current = false; onMore(j); }}
              >
                Más
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredientes reales de la pizza activa flotando a su alrededor */}
      <div className="floaters" aria-hidden>
        <div className={`fcover${coverOn ? " on" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PIZZAS[coverK].image} alt="" />
        </div>
        {itemsK !== null &&
          ING[itemsK].map((it, i) => {
            const p = SPOTS[i];
            const m = Math.max(it.w, it.h);
            return (
              <div
                key={`${itemsK}-${i}`}
                className={`fl${go ? " go" : ""}`}
                style={{
                  "--x": `${p.x}%`,
                  "--y": `${p.y}%`,
                  "--w": `calc(var(--S) * ${((p.s * it.w) / m).toFixed(3)})`,
                  "--h": `calc(var(--S) * ${((p.s * it.h) / m).toFixed(3)})`,
                  "--rot": `${p.r}deg`,
                  "--b": `${p.b}px`,
                  "--sd": `${i * 70}ms`,
                  "--d": `${p.d}s`,
                  "--dl": `${p.dl}s`,
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--rr": `${p.rr}deg`,
                  "--dir": p.dir,
                } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt="" draggable={false} />
              </div>
            );
          })}
      </div>

      <div className="h-info">
        <div className="idx"><span>0{shown + 1}</span><i /><span>0{N}</span></div>
        <h1 className={`h-name${swap ? " sw" : ""}`}>{p.name}</h1>
        <div className={`h-row${swap ? " sw" : ""}`}>
          <span className="h-price">{eur(p.price).replace(" €", "")}<small>€</small></span>
          <button type="button" className="btn btn-menu" onClick={onMenu}>Ver menú</button>
        </div>
      </div>

      <div className="dots" aria-label="Pizzas">
        {PIZZAS.map((x, j) => (
          <button key={x.id} type="button" aria-label={x.name} className={j === k ? "on" : ""} onClick={() => toK(j)} />
        ))}
      </div>
      <div className="arrows">
        <button type="button" aria-label="Anterior" onClick={() => stepBy(-1)}>&larr;</button>
        <button type="button" aria-label="Siguiente" onClick={() => stepBy(1)}>&rarr;</button>
      </div>
      <div className="hint">Gira la carta</div>
    </section>
  );
}
