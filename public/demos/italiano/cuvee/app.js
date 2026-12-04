/* =====================================================================
   CUVÉE · Propuesta web «Italiano»
   ---------------------------------------------------------------------
   ▸ TODO lo que cambia de un restaurante a otro está en RESTAURANT.
     Cambia "name" y el resto de datos y la web entera se actualiza
     (cabecera, título de la pestaña, firma del pie, formularios…).
   ▸ Colores y fuentes: variables en :root de styles.css.
   ===================================================================== */
const RESTAURANT = {
  name: "CUVÉE",
  tagline: "Setenta y dos horas de fermentación, noventa segundos de horno de leña y una sala que se enciende cuando cae el sol.",
  neighborhood: "Barrio de las Letras",
  city: "Madrid",
  timezone: "Europe/Madrid",           // zona horaria para el reloj y el «Abierto / Cerrado»
  street: "Calle de las Huertas, 21",
  postal: "28014 Madrid",
  coords: { lat: 40.4146, lng: -3.6990 },
  phone: "+34 910 000 000",            // se muestra tal cual; el enlace usa solo los dígitos
  whatsapp: "34600000000",             // formato internacional sin «+» ni espacios
  email: "hola@cuvee.example",
  currency: "€",
  // Horario por día. 0 = domingo … 6 = sábado. null = cerrado.
  // Si cierra después de medianoche, pon la hora de cierre tal cual ("00:30").
  hours: {
    1: null,
    2: [["19:30", "23:30"]],
    3: [["19:30", "23:30"]],
    4: [["19:30", "00:00"]],
    5: [["13:30", "16:00"], ["19:30", "00:30"]],
    6: [["13:30", "16:30"], ["19:30", "00:30"]],
    0: [["13:30", "16:30"], ["19:30", "23:00"]],
  },
  social: [
    { label: "Instagram", url: "https://instagram.com/", icon: "ig" },
    { label: "TikTok", url: "https://tiktok.com/", icon: "tt" },
    { label: "Facebook", url: "https://facebook.com/", icon: "fb" },
    { label: "Reseñas", url: "https://maps.google.com/", icon: "star" },
  ],
  // Carta. Etiquetas: v = vegetariano, h = picante, s = sugerencia de la casa
  menu: [
    { id: "antipasti", title: "Antipasti", items: [
      { n: "Burrata pugliese", d: "Burrata cremosa de Andria, tomates confitados, pesto de albahaca y pan de masa madre tostado al horno.", p: 14.5, t: ["v", "s"] },
      { n: "Carpaccio di manzo", d: "Lomo de vaca madurado en láminas finas, rúcula, lascas de parmigiano de 24 meses y aceite de limón.", p: 15 },
      { n: "Arancini al tartufo", d: "Croquetas sicilianas de risotto con corazón de mozzarella y crema de trufa negra.", p: 11, t: ["v"] },
      { n: "Focaccia della casa", d: "Recién horneada, con romero, sal en escamas y aceite de oliva virgen extra.", p: 6.5, t: ["v"] },
      { n: "Vitello tonnato", d: "Ternera asada a baja temperatura, salsa de atún y alcaparras de Pantelleria.", p: 13.5 },
    ]},
    { id: "pizze", title: "Pizze", items: [
      { n: "Margherita DOP", d: "Tomate San Marzano, fior di latte, albahaca fresca y aceite de oliva. La que lo empezó todo.", p: 12, t: ["v"] },
      { n: "Diavola", d: "Salame piccante de Calabria, mozzarella, guindilla fresca y un hilo de miel de castaño.", p: 14.5, t: ["h"] },
      { n: "Notte nera", d: "Base de crema de setas, mozzarella ahumada, trufa negra y huevo de corral al centro.", p: 18, t: ["v", "s"] },
      { n: "Mortadella e pistacchio", d: "Bianca con stracciatella, mortadela de Bolonia IGP y pistacho de Bronte picado.", p: 16.5, t: ["s"] },
      { n: "Quattro formaggi", d: "Fior di latte, gorgonzola dolce, taleggio y parmigiano, con nueces caramelizadas.", p: 15, t: ["v"] },
      { n: "Marinara", d: "Tomate, ajo, orégano siciliano y aceite. Sin queso, todo carácter.", p: 10, t: ["v"] },
    ]},
    { id: "paste", title: "Paste", items: [
      { n: "Cacio e pepe", d: "Tonnarelli frescos, pecorino romano y pimienta negra tostada al momento.", p: 14, t: ["v"] },
      { n: "Carbonara vera", d: "Rigatoni, guanciale crujiente, yema de huevo curada y pecorino. Sin nata, nunca.", p: 15.5, t: ["s"] },
      { n: "Pappardelle al ragù", d: "Ragú de carrillera de ternera estofado ocho horas en vino tinto.", p: 17 },
      { n: "Linguine all'astice", d: "Medio bogavante, tomate cherry, ajo y un toque de guindilla.", p: 26, t: ["h"] },
    ]},
    { id: "dolci", title: "Dolci", items: [
      { n: "Tiramisù della nonna", d: "Mascarpone batido a mano, café de especialidad y cacao amargo.", p: 7.5, t: ["v", "s"] },
      { n: "Cannoli siciliani", d: "Barquillo crujiente relleno de ricotta de oveja, naranja confitada y pistacho.", p: 7, t: ["v"] },
      { n: "Panna cotta", d: "Vainilla de Madagascar y coulis de frutos rojos del día.", p: 6.5, t: ["v"] },
      { n: "Affogato", d: "Gelato de fior di latte «ahogado» en un espresso doble.", p: 5.5, t: ["v"] },
    ]},
    { id: "bebidas", title: "Bebidas", items: [
      { n: "Negroni", d: "Gin, vermut rosso y bitter, con piel de naranja.", p: 11 },
      { n: "Spritz", d: "Aperitivo, prosecco y soda. El atardecer en copa.", p: 9 },
      { n: "Chianti Classico DOCG", d: "Copa / botella. Toscana, sangiovese, cereza y especias.", p: 6.5 },
      { n: "Lambrusco di Sorbara", d: "Tinto espumoso, fresco y seco. Pide la botella para compartir.", p: 24 },
      { n: "Limonata artigianale", d: "Limón de Amalfi, menta y agua con gas.", p: 4.5, t: ["v"] },
    ]},
  ],
};

{
  const R = RESTAURANT;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const DAYS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const money = (n) => `${n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0 })} ${R.currency}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${R.coords.lat},${R.coords.lng}`;
  const fmtCoord = (v, pos, neg) => `${Math.abs(v).toFixed(4)}° ${v >= 0 ? pos : neg}`;

  /* ---------- 1. Datos de marca en la página ---------- */
  const text = {
    name: R.name, tagline: R.tagline, neighborhood: R.neighborhood, city: R.city,
    street: R.street, cityline: R.postal, address: `${R.street}, ${R.postal}`,
    phone: R.phone, email: R.email, coords: `${fmtCoord(R.coords.lat, "N", "S")} — ${fmtCoord(R.coords.lng, "E", "O")}`,
  };
  $$("[data-c]").forEach((el) => { const v = text[el.dataset.c]; if (v != null) el.textContent = v; });
  const hrefs = { tel: `tel:${R.phone.replace(/[^\d+]/g, "")}`, mail: `mailto:${R.email}`, whatsapp: `https://wa.me/${R.whatsapp}` };
  $$("[data-href]").forEach((el) => (el.href = hrefs[el.dataset.href]));
  $("#map").href = mapsUrl;
  document.title = `${R.name} · Cocina italiana · ${R.city}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- 2. Reloj y estado Abierto / Cerrado (hora del restaurante) ---------- */
  const toMin = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const nowThere = () => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: R.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const g = (t) => parts.find((p) => p.type === t).value;
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")), min: +g("hour") * 60 + +g("minute"), label: `${g("hour")}:${g("minute")}` };
  };
  // Devuelve {open:true, until} o {open:false, next}
  const openState = ({ day, min }) => {
    const ranges = (d) => (R.hours[(d + 7) % 7] || []).map(([a, b]) => { const s = toMin(a); let e = toMin(b); if (e <= s) e += 1440; return [s, e]; });
    for (const [s, e] of ranges(day)) if (min >= s && min < e) return { open: true, until: e % 1440 };
    for (const [s, e] of ranges(day - 1)) if (e > 1440 && min < e - 1440) return { open: true, until: e - 1440 };
    for (let k = 0; k < 7; k++) for (const [s] of ranges(day + k)) if (k > 0 || s > min) return { open: false, next: s, inDays: k };
    return { open: false };
  };
  const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const tick = () => {
    const n = nowThere(), st = openState(n);
    $("#clock").textContent = n.label;
    $("#clock").dateTime = n.label;
    $("#open-state").textContent = st.open ? `Abierto · hasta ${hhmm(st.until)}` : st.next != null ? `Cerrado · abre ${st.inDays === 0 ? "a las" : st.inDays === 1 ? "mañana" : DAYS[(n.day + st.inDays) % 7].toLowerCase()} ${hhmm(st.next)}` : "Cerrado";
    $(".status .dot").classList.toggle("closed", !st.open);
  };
  tick(); setInterval(tick, 20000);

  /* ---------- 3. Horario detallado ---------- */
  const today = nowThere().day;
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = R.hours[d];
    return `<li class="${d === today ? "today" : ""}"><span>${DAYS[d]}${d === today ? " · hoy" : ""}</span><span>${h ? h.map(([a, b]) => `${a} – ${b}`).join(" · ") : "Cerrado"}</span></li>`;
  }).join("");

  /* ---------- 4. Redes ---------- */
  const ICONS = {
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.3 4.5 5 4.8"/>',
    fb: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V21M6 11h8"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  };
  $("#social").innerHTML = R.social.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[s.icon] || ICONS.star}</svg>${esc(s.label)}</a></li>`).join("");

  /* ---------- 5. Carta interactiva ---------- */
  const TAGS = { v: "Veggie", h: "Picante", s: "De la casa" };
  let current = R.menu[0].id;
  const tabs = $("#tabs"), panel = $("#menu-panel"), veg = $("#veg-only");
  const renderTabs = () => {
    tabs.innerHTML = R.menu.map((c) => {
      const count = c.items.filter((i) => !veg.checked || (i.t || []).includes("v")).length;
      return `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="menu-panel" aria-selected="${c.id === current}" tabindex="${c.id === current ? 0 : -1}" data-id="${c.id}">${esc(c.title)}<sup>${count}</sup></button>`;
    }).join("");
    panel.setAttribute("aria-labelledby", `tab-${current}`);
  };
  const renderPanel = () => {
    const cat = R.menu.find((c) => c.id === current);
    const items = cat.items.filter((i) => !veg.checked || (i.t || []).includes("v"));
    panel.innerHTML = items.length ? items.map((i, k) => `
      <article class="dish" style="--i:${k}">
        <h3>${esc(i.n)}${(i.t || []).map((t) => `<span class="tag ${t}">${TAGS[t]}</span>`).join("")}</h3>
        <span class="price">${money(i.p)}</span>
        <p>${esc(i.d)}</p>
      </article>`).join("") : `<p class="empty">No hay opciones vegetarianas en esta sección. Prueba en otra.</p>`;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
  };
  const select = (id, focus) => {
    current = id; renderTabs(); renderPanel();
    const t = $(`#tab-${id}`);
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest", inline: "center" });
    if (focus) t.focus({ preventScroll: true });
    // si la barra está fija y el usuario está más abajo, sube al inicio de la carta
    const bar = $("#carta .menu-bar").getBoundingClientRect();
    const pt = panel.getBoundingClientRect().top;
    if (pt < bar.bottom) scrollTo({ top: scrollY + pt - bar.bottom - 8, behavior: reduce ? "auto" : "smooth" });
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) select(b.dataset.id); });
  tabs.addEventListener("keydown", (e) => {
    const i = R.menu.findIndex((c) => c.id === current);
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); select(R.menu[(i + d + R.menu.length) % R.menu.length].id, true); }
  });
  veg.addEventListener("change", () => { renderTabs(); renderPanel(); });
  renderTabs(); renderPanel();

  /* ---------- 6. Reservas ---------- */
  const form = $("#book-form"), dateI = $("#f-date"), timeS = $("#f-time"), people = $("#f-people"), msg = $("#form-msg");
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parseDay = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  const slots = (date) => (R.hours[date.getDay()] || []).flatMap(([a, b]) => {
    const s = toMin(a); let e = toMin(b); if (e <= s) e += 1440;
    // si es hoy, solo horas con al menos 30 min de margen
    const now = new Date(), isToday = iso(date) === iso(now), from = now.getHours() * 60 + now.getMinutes() + 30;
    const out = []; for (let m = s; m <= e - 60; m += 30) if (!isToday || m >= from) out.push(hhmm(m)); return out;
  });
  const fillTimes = () => {
    const list = dateI.value ? slots(parseDay(dateI.value)) : [];
    timeS.innerHTML = list.length ? `<option value="">Elige hora</option>` + list.map((t) => `<option>${t}</option>`).join("") : `<option value="">Cerrado ese día</option>`;
    timeS.disabled = !list.length;
  };
  const start = new Date(); let guard = 0;
  while (!slots(start).length && guard++ < 7) start.setDate(start.getDate() + 1);
  dateI.min = iso(new Date()); dateI.value = iso(start); fillTimes();
  dateI.addEventListener("change", fillTimes);
  form.addEventListener("click", (e) => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    people.value = people.textContent = Math.min(12, Math.max(1, +people.textContent + +b.dataset.step));
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form), name = f.get("name").trim(), phone = f.get("phone").trim();
    const bad = [];
    $("#f-name").setAttribute("aria-invalid", !name); if (!name) bad.push("tu nombre");
    const okPhone = phone.replace(/\D/g, "").length >= 9;
    $("#f-phone").setAttribute("aria-invalid", !okPhone); if (!okPhone) bad.push("un teléfono válido");
    if (!f.get("date") || f.get("date") < dateI.min) bad.push("un día a partir de hoy");
    if (!f.get("time")) bad.push("la hora");
    if (bad.length) { msg.className = "form-msg err"; msg.textContent = `Falta ${bad.join(", ")}.`; return; }
    const day = parseDay(f.get("date")).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    const n = +people.textContent;
    const text = `Hola ${R.name}, quiero reservar mesa para ${n} ${n === 1 ? "persona" : "personas"} el ${day} a las ${f.get("time")}. Nombre: ${name}. Teléfono: ${phone}.${f.get("notes").trim() ? ` Comentarios: ${f.get("notes").trim()}` : ""}`;
    msg.className = "form-msg ok";
    msg.innerHTML = `Listo, ${esc(name)}: ${n} ${n === 1 ? "persona" : "personas"}, ${esc(day)}, ${esc(f.get("time"))}. <a href="https://wa.me/${R.whatsapp}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Enviar la solicitud por WhatsApp →</a>`;
  });

  /* ---------- 7. Cabecera, menú móvil y dock ---------- */
  const book = $("#reservas"), top = $(".top"), burger = $(".burger"), drawer = $("#drawer"), dock = $(".dock");
  const setDrawer = (open) => {
    burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    drawer.hidden = !open; document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setDrawer(drawer.hidden));
  drawer.addEventListener("click", (e) => { if (e.target.closest("a")) setDrawer(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) setDrawer(false); });

  /* ---------- 8. Apariciones al hacer scroll ---------- */
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
  requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));

  // Manifiesto: las palabras se encienden según avanzas
  const st = $("#statement");
  st.innerHTML = st.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
  const words = $$(".w", st), manifesto = $(".manifesto");

  /* ---------- 9. Parallax de capas ---------- */
  const stage = $("#stage"), hero = $(".hero");
  const layers = $$(".layer", stage).map((el) => ({ el, depth: +el.dataset.depth, ox: 0, oy: 0, isPlate: el.classList.contains("plate") }));
  const pizza = $(".pizza", stage);
  const measure = () => {
    const sw = stage.offsetWidth, sh = stage.offsetHeight;
    layers.forEach((l) => { l.ox = l.el.offsetLeft + l.el.offsetWidth / 2 - sw / 2; l.oy = l.el.offsetTop + l.el.offsetHeight / 2 - sh / 2; });
  };
  measure(); addEventListener("resize", measure);
  const tgt = { x: 0, y: 0, spread: 0 }, cur = { x: 0, y: 0, spread: 0 };
  let heroVisible = true, burst = 0;

  if (fine && !reduce) {
    // Escritorio: el cursor mueve las capas; arrastrar las abre; clic = pequeño estallido
    addEventListener("pointermove", (e) => { tgt.x = (e.clientX / innerWidth) * 2 - 1; tgt.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
    stage.addEventListener("pointerdown", (e) => { stage.classList.add("drag"); tgt.spread = 1; burst = 1; stage.setPointerCapture(e.pointerId); });
    const up = () => { stage.classList.remove("drag"); tgt.spread = 0; };
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  }
  new IntersectionObserver(([x]) => { heroVisible = x.isIntersecting; }).observe(hero);

  const scrollFx = () => {
    const y = scrollY, vh = innerHeight;
    top.classList.toggle("scrolled", y > 20);
    const bk = book.getBoundingClientRect();   // el dock se oculta mientras rellenas la reserva
    dock.classList.toggle("show", y > vh * 0.6 && !(bk.top < vh * 0.6 && bk.bottom > vh * 0.4));
    // manifiesto
    const r = (innerWidth >= 900 ? manifesto : st).getBoundingClientRect();
    const p = innerWidth >= 900 ? -r.top / Math.max(1, r.height - vh) : (vh * 0.85 - r.top) / (r.height + vh * 0.35);
    const on = Math.round(Math.min(1, Math.max(0, p * 1.15)) * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < on));
  };

  const loop = () => {
    scrollFx();
    if (heroVisible && !reduce) {
      const k = fine ? 0.08 : 0.15;
      burst *= 0.9;
      for (const key of ["x", "y", "spread"]) cur[key] += (tgt[key] - cur[key]) * k;
      const p = Math.min(1, scrollY / hero.offsetHeight);      // progreso del scroll en el hero
      const amp = fine ? 26 : 0;                                // en táctil no hay seguimiento de dedo
      const travel = fine ? 140 : 60;                           // en móvil, movimiento más contenido
      for (const l of layers) {
        const open = (cur.spread * 0.35 + burst * 0.25 + p * 0.5) * (l.isPlate ? 0 : 1);
        const tx = -cur.x * amp * l.depth + l.ox * open;
        const ty = -cur.y * amp * l.depth + l.oy * open - p * travel * l.depth;
        l.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }
      pizza.style.setProperty("--spin", `${(p * 50 + cur.x * 8).toFixed(2)}deg`);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
