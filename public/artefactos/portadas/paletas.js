/* CUVÉE · Paletas de color de las portadas web.
 * Cada portada usa variables CSS (--p principal, --p2 acento claro, --bg fondo, --on-p texto sobre botón).
 * Este script aplica la paleta elegida (?paleta=<id> en la URL o mensaje del catálogo)
 * y añade el selector bicolor: un circulito mitad color principal, mitad fondo. */
(function () {
  var PALETAS = [
    { id: "rubi", nombre: "Rojo Rubí", p: "#B91C1C", p2: "#E04545", bg: "#120E0E", onp: "#F6F1EA" },
    { id: "esmeralda", nombre: "Verde Esmeralda", p: "#10B981", p2: "#34D399", bg: "#0C1411", onp: "#04130D" },
    { id: "ambar", nombre: "Ámbar Dorado", p: "#F59E0B", p2: "#FBBF24", bg: "#15120C", onp: "#1A1206" },
    { id: "cobalto", nombre: "Azul Cobalto", p: "#3B82F6", p2: "#6EA4FA", bg: "#0B101B", onp: "#FFFFFF" },
    { id: "frambuesa", nombre: "Frambuesa Intenso", p: "#E11D48", p2: "#FB5779", bg: "#150D12", onp: "#FFFFFF" },
  ];
  var root = document.documentElement;
  var actual = PALETAS[0];

  function buscar(id) {
    for (var i = 0; i < PALETAS.length; i++) if (PALETAS[i].id === id) return PALETAS[i];
    return null;
  }

  function aplicar(id, avisar) {
    var pal = buscar(id);
    if (!pal) return;
    actual = pal;
    root.style.setProperty("--p", pal.p);
    root.style.setProperty("--p2", pal.p2);
    root.style.setProperty("--bg", pal.bg);
    root.style.setProperty("--on-p", pal.onp);
    root.setAttribute("data-paleta", pal.id);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", pal.bg);
    pintarSelector();
    try { document.dispatchEvent(new CustomEvent("cuvee:paleta", { detail: pal })); } catch (e) {}
    if (avisar && window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: "cuvee-paleta", id: pal.id }, "*"); } catch (e) {}
    }
  }

  window.CUVEE_PALETAS = PALETAS;
  window.cuveePaleta = function () { return actual; };

  var inicial = null;
  try { inicial = new URLSearchParams(location.search).get("paleta"); } catch (e) {}
  aplicar(buscar(inicial) ? inicial : PALETAS[0].id, false);

  window.addEventListener("message", function (e) {
    var d = e && e.data;
    if (d && d.type === "cuvee-paleta" && typeof d.id === "string") aplicar(d.id, false);
  });

  /* ---------- Selector bicolor ---------- */
  var caja = null;
  var CSS =
    ".cpal{position:fixed;z-index:60;right:clamp(.8rem,2vw,1.4rem);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:.55rem;padding:.55rem;border-radius:999px;background:rgba(10,10,10,.42);border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-family:Inter,system-ui,sans-serif}" +
    ".cpal-dot{all:unset;box-sizing:border-box;position:relative;width:22px;height:22px;border-radius:50%;cursor:pointer;background:linear-gradient(135deg,var(--a) 0 50%,var(--b) 50% 100%);box-shadow:0 0 0 1px rgba(255,255,255,.28) inset,0 2px 6px rgba(0,0,0,.45);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}" +
    ".cpal-dot:hover{transform:scale(1.15)}" +
    ".cpal-dot[aria-pressed=true]{box-shadow:0 0 0 1px rgba(255,255,255,.28) inset,0 0 0 2px rgba(10,10,10,.9),0 0 0 3.5px var(--a)}" +
    ".cpal-dot:focus-visible{outline:1px solid #fff;outline-offset:4px}" +
    ".cpal-dot::after{content:attr(data-nombre);position:absolute;right:calc(100% + 14px);top:50%;transform:translate(6px,-50%);white-space:nowrap;font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:#f4efe8;background:rgba(10,10,10,.78);border:1px solid rgba(255,255,255,.12);padding:.4rem .65rem;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}" +
    ".cpal-dot:hover::after,.cpal-dot:focus-visible::after{opacity:1;transform:translate(0,-50%)}" +
    ".cpal-dot.otra{display:none}" +
    ".cpal.abierta .cpal-dot.otra{display:block;animation:cpalin .35s cubic-bezier(.2,.8,.2,1) both}" +
    "@keyframes cpalin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}" +
    "@media(hover:hover){.cpal:hover .cpal-dot.otra{display:block}}" +
    "@media(max-width:820px){.cpal{top:auto;bottom:1rem;transform:none;right:.8rem;padding:.45rem}.cpal-dot{width:20px;height:20px}}" +
    "@media print{.cpal{display:none}}";

  function pintarSelector() {
    if (!caja) return;
    var botones = caja.querySelectorAll(".cpal-dot");
    for (var i = 0; i < botones.length; i++) {
      var b = botones[i];
      var on = b.getAttribute("data-id") === actual.id;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("otra", !on);
      // La paleta activa va primero (arriba en escritorio, abajo en móvil por el orden de lectura).
      b.style.order = on ? "-1" : "0";
    }
  }

  function montar() {
    if (caja || !document.body) return;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    caja = document.createElement("div");
    caja.className = "cpal";
    caja.setAttribute("role", "group");
    caja.setAttribute("aria-label", "Paleta de color");
    PALETAS.forEach(function (pal) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cpal-dot";
      b.setAttribute("data-id", pal.id);
      b.setAttribute("data-nombre", pal.nombre);
      b.setAttribute("aria-label", "Paleta " + pal.nombre + " (" + pal.p + " · " + pal.bg + ")");
      b.title = pal.nombre;
      b.style.setProperty("--a", pal.p);
      b.style.setProperty("--b", pal.bg);
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (pal.id === actual.id) { caja.classList.toggle("abierta"); return; }
        aplicar(pal.id, true);
        caja.classList.remove("abierta");
      });
      caja.appendChild(b);
    });
    document.addEventListener("click", function (ev) {
      if (caja && !caja.contains(ev.target)) caja.classList.remove("abierta");
    });
    document.body.appendChild(caja);
    pintarSelector();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
