"use client";

import { useEffect, useRef, useState } from "react";
import CartPanel, { type Cart } from "./CartPanel";
import { MENU, PIZZAS, eur } from "./data";
import { ING_DEFS } from "./ingredients";
import PizzaDrawer from "./PizzaDrawer";
import PizzaWheel from "./PizzaWheel";
import ReserveModal from "./ReserveModal";

type Open = "drawer" | "cart" | "reserve" | null;

const NAV = [
  { id: "carta", label: "Menú" },
  { id: "donde", label: "Ubicación" },
  { id: "contacto", label: "Contáctanos" },
];

/** Pizzería napoletana (sección Italiano de CUVÉE). */
export default function Pizzeria() {
  const root = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mnav, setMnav] = useState(false);
  const [open, setOpen] = useState<Open>(null);
  const [drawerK, setDrawerK] = useState(0);
  const [cart, setCart] = useState<Cart>({});
  const [bump, setBump] = useState(false);
  const [tab, setTab] = useState(Object.keys(MENU)[0]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const close = () => setOpen(null);

  // Navegación: la página no tiene scroll libre, cada enlace lleva a su sección
  const goTo = (id: string) => {
    setMnav(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Barra superior con fondo al salir de la portada
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 30);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Escape cierra cualquier panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Aparición suave de los bloques .rv
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.15 },
    );
    root.current?.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const add = (id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setBump(true);
    setTimeout(() => setBump(false), 250);
  };

  return (
    <div className="pz" ref={root}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs dangerouslySetInnerHTML={{ __html: ING_DEFS }} />
      </svg>

      {/* Barra superior: MENÚ, UBICACIÓN y CONTÁCTANOS */}
      <header className={scrolled ? "scrolled" : ""}>
        <a href="#pizzas" className="brand" aria-label="CUVÉE, inicio" onClick={(e) => { e.preventDefault(); goTo("pizzas"); }}>
          <span className="brand-mark" />
          <span><b>CUVÉE</b><small>Pizza Napoletana</small></span>
        </a>
        <nav>
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} className={i === 0 ? "nav-menu" : "lnk"} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>
              {n.label}
            </a>
          ))}
          <button type="button" className="burger" aria-label="Menú" aria-expanded={mnav} onClick={() => setMnav((v) => !v)}>
            <span /><span />
          </button>
        </nav>
      </header>
      <div className={`mnav${mnav ? " on" : ""}`}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>{n.label}</a>
        ))}
      </div>

      <main id="top">
        <PizzaWheel
          locked={open !== null}
          scroller={root}
          onMore={(k) => { setDrawerK(k); setOpen("drawer"); }}
          onMenu={() => goTo("carta")}
        />

        <section id="horno">
          <div className="wrap two">
            <div className="photo rv">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PIZZAS[1].image} alt="Pizza napoletana saliendo del horno de leña" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="label cap">Horno de leña · 485 °C</span>
            </div>
            <div>
              <span className="label rv">El Horno</span>
              <h2 className="big rv d1">Tiempo, fuego<br />y <span className="serif">harina</span></h2>
              <p className="lead rv d2">
                Nuestra masa fermenta lentamente durante dos días a temperatura controlada. El resultado: borde alveolado, ligero y digestivo.
                Después, un horno de leña de piedra volcánica la sella en apenas minuto y medio. Los tomates, la mozzarella y los quesos llegan
                cada semana desde Campania, Apulia y Lombardía.
              </p>
              <div className="facts rv d3">
                <div><b>48<sup>h</sup></b><span>de fermentación lenta de la masa</span></div>
                <div><b>485<sup>°C</sup></b><span>en la solera del horno de leña</span></div>
                <div><b>100<sup>%</sup></b><span>ingredientes DOP importados de Italia</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="carta">
          <div className="wrap">
            <div className="menu-top">
              <div>
                <span className="label rv">La Carta</span>
                <h2 className="big rv d1" style={{ marginBottom: 0 }}>Para compartir<br /><span className="serif">o no</span></h2>
              </div>
              <div className="tabs rv d2" role="tablist">
                {Object.keys(MENU).map((t) => (
                  <button key={t} type="button" role="tab" aria-selected={t === tab} className={`tab${t === tab ? " on" : ""}`} onClick={() => setTab(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="dishes" key={tab}>
              {MENU[tab].map((x, i) => (
                <div className="dish" key={x.id} style={{ animationDelay: `${i * 45}ms` }}>
                  <h4>{x.name}</h4>
                  <span className="pr">{eur(x.price)}</span>
                  <button type="button" className="add" aria-label={`Añadir ${x.name}`} onClick={() => add(x.id)}>+</button>
                  <p>{x.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="donde">
          <div className="wrap two" style={{ alignItems: "stretch" }}>
            <div>
              <span className="label rv">Dónde estamos</span>
              <h2 className="big rv d1">Ven<br />con <span className="serif">hambre</span></h2>
              <div className="info rv d2">
                <div><span className="label">Dirección</span><p>Via Toledo 18, Barrio Latino<br />28012 Madrid</p></div>
                <div>
                  <span className="label">Horarios</span>
                  <div className="hrs">
                    <span>Mar – Jue</span><span>13:00 – 16:00 · 20:00 – 23:30</span>
                    <span>Vie – Sáb</span><span>13:00 – 16:30 · 20:00 – 00:30</span>
                    <span>Domingo</span><span>13:00 – 17:00</span>
                    <span>Lunes</span><span>Cerrado</span>
                  </div>
                </div>
                <div id="contacto">
                  <span className="label">Contacto</span>
                  <p>+34 910 000 018<br /><a href="mailto:hola@cuvee.example" style={{ color: "var(--red)" }}>hola@cuvee.example</a></p>
                  <button type="button" className="btn btn-solid" style={{ marginTop: "1rem" }} onClick={() => setOpen("reserve")}>Reservar mesa</button>
                </div>
              </div>
            </div>
            <div className="map rv d2">
              <iframe
                title="Mapa de CUVÉE Pizza Napoletana"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Madrid+Lavapi%C3%A9s&output=embed"
              />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="f-grid">
          <div>
            <a href="#pizzas" className="brand" onClick={(e) => { e.preventDefault(); goTo("pizzas"); }}>
              <span className="brand-mark" /><span><b>CUVÉE</b><small>Pizza Napoletana</small></span>
            </a>
            <p className="tiny">Pizza napoletana artesanal. Masa madre, leña y producto italiano.</p>
          </div>
          <div>
            <h5 className="label">Enlaces</h5>
            <ul>
              {[["pizzas", "Pizzas"], ["horno", "El Horno"], ["carta", "La Carta"], ["donde", "Dónde estamos"]].map(([id, t]) => (
                <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); goTo(id); }}>{t}</a></li>
              ))}
            </ul>
          </div>
          <div><h5 className="label">Horarios</h5><ul><li>Mar – Jue · 13–16 / 20–23:30</li><li>Vie – Sáb · hasta 00:30</li><li>Dom · 13–17</li></ul></div>
          <div><h5 className="label">Redes</h5><ul><li><a href="#">Instagram</a></li><li><a href="#">TikTok</a></li><li><a href="#">Facebook</a></li></ul></div>
        </div>
        <div className="copy"><span>© 2026 CUVÉE Pizza Napoletana. Todos los derechos reservados.</span><span className="cuvee">Sección Italiano</span></div>
      </footer>

      <button
        type="button"
        className={`cart-btn fcart${count > 0 ? " on" : ""}`}
        aria-label="Abrir pedido"
        style={{ background: "var(--bg2)" }}
        onClick={() => setOpen("cart")}
      >
        <span className="t">Pedido</span>
        <span className={`count${bump ? " bump" : ""}`}>{count}</span>
      </button>

      <div className={`scrim${open ? " on" : ""}`} onClick={close} />
      <PizzaDrawer index={drawerK} open={open === "drawer"} onClose={close} />
      <CartPanel open={open === "cart"} cart={cart} setCart={setCart} onClose={close} />
      <ReserveModal open={open === "reserve"} onClose={close} />
    </div>
  );
}
