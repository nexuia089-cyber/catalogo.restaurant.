import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, DM_Sans } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import "./como-funciona.css";
import { versioned } from "@/lib/assets";

export const metadata: Metadata = { title: "Cómo funciona — CUVÉE" };

const serif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--hw-serif" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--hw-sans" });

/** Palabra o frase destacada en rojo carmesí. */
function R({ children }: { children: React.ReactNode }) {
  return <strong className="hw-red">{children}</strong>;
}

/** Sello "EXCLUSIVIDAD 1 DE 1" con trazo fino. */
function Stamp() {
  const teeth = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const r = i % 2 ? 58 : 64;
    return `${(80 + Math.cos(a) * r).toFixed(2)},${(80 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 160 160" className="hw-visual hw-stamp" aria-hidden>
      <g transform="rotate(-14 80 80)" fill="none" stroke="currentColor" strokeLinejoin="round">
        <polygon points={teeth} strokeWidth="1.6" />
        <circle cx="80" cy="80" r="48" strokeWidth="1.2" />
        <circle cx="80" cy="80" r="43" strokeWidth="0.8" strokeDasharray="2 3" />
        <rect x="14" y="62" width="132" height="26" rx="3" fill="#120809" strokeWidth="1.6" />
        <text x="80" y="80.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="15" fontWeight="700" letterSpacing="1.2" fontFamily="var(--hw-sans), sans-serif">EXCLUSIVIDAD</text>
        <text x="80" y="111" textAnchor="middle" fill="currentColor" stroke="none" fontSize="14" fontWeight="700" letterSpacing="1" fontFamily="var(--hw-sans), sans-serif">1 DE 1</text>
        <path d="M58 50h44M64 44h32" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Esquema de wireframe en líneas finas de luz roja. */
function Wireframe() {
  return (
    <svg viewBox="0 0 300 160" className="hw-visual hw-wire" aria-hidden fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M40 18h44M40 18v40h24M262 140h-40v-30h-14" strokeDasharray="4 4" opacity="0.7" />
      <circle cx="40" cy="18" r="3" fill="currentColor" />
      <circle cx="262" cy="140" r="3.5" fill="currentColor" />
      <rect x="86" y="26" width="128" height="104" rx="5" strokeWidth="1.3" />
      <path d="M86 40h128" />
      <circle cx="94" cy="33" r="1.6" fill="currentColor" />
      <circle cx="100" cy="33" r="1.6" fill="currentColor" />
      <circle cx="106" cy="33" r="1.6" fill="currentColor" />
      <rect x="92" y="46" width="34" height="76" rx="2" opacity="0.8" />
      <path d="M97 54h22M97 62h18M97 70h22M97 78h16M97 86h20" opacity="0.7" />
      <rect x="132" y="46" width="76" height="34" rx="2" />
      <path d="M132 46l76 34M208 46l-76 34" opacity="0.6" />
      <rect x="132" y="86" width="36" height="24" rx="2" />
      <path d="M132 86l36 24M168 86l-36 24" opacity="0.6" />
      <rect x="172" y="86" width="36" height="24" rx="2" />
      <path d="M172 86l36 24M208 86l-36 24" opacity="0.6" />
      <path d="M132 116h50M132 122h34" opacity="0.6" />
      <rect x="226" y="36" width="44" height="18" rx="2" />
      <path d="M231 42h28M231 48h20" opacity="0.7" />
      <rect x="22" y="108" width="44" height="18" rx="2" />
      <path d="M27 114h28M27 120h20" opacity="0.7" />
      <path d="M214 45h12M66 117h20" />
      <circle cx="196" cy="70" r="2.5" fill="currentColor" />
      <circle cx="118" cy="110" r="2.5" fill="currentColor" />
    </svg>
  );
}

/** Miniaturas flotantes de interfaz de restaurante (capturas reales del catálogo). */
function Thumbs() {
  const shots = [
    ["/images/previews/cuvee-italiano.jpg", "hw-t1"],
    ["/images/previews/ruota-pizzeria.jpg", "hw-t3"],
    ["/images/previews/cuvee-postres.jpg", "hw-t2"],
  ];
  return (
    <div className="hw-visual hw-thumbs" aria-hidden>
      {shots.map(([src, cls]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={versioned(src)} alt="" width={960} height={600} loading="lazy" decoding="async" className={`hw-thumb ${cls}`} />
      ))}
    </div>
  );
}

const CARDS = [
  {
    n: "01",
    title: <>Diseños únicos de <span className="hw-red">una sola venta</span></>,
    body: <>Ningún restaurante merece verse igual a otro. Cada diseño de nuestro catálogo se vende <R>una sola vez</R>: en el momento en que lo eliges, se elimina definitivamente de la colección para garantizar que tu web sea <R>completamente exclusiva</R>.</>,
    visual: <Stamp />,
  },
  {
    n: "02",
    title: <>Las demos son <span className="hw-red">solo una maqueta</span></>,
    body: <>Los nombres, fotografías, cartas y datos que ves en el catálogo son <R>totalmente ficticios</R>. Funcionan únicamente como <R>muestra interactiva</R> para que sientas el estilo, el movimiento y la estructura visual; no tienen nada que ver con el resultado final de tu negocio.</>,
    visual: <Wireframe />,
  },
  {
    n: "03",
    title: <>Moldeada <span className="hw-red">100%</span> a tu restaurante</>,
    body: <>La maqueta representa solo la <R>base inicial</R> del proyecto. A partir de ahí, construimos tu web definitiva con tus propias fotografías, textos, menús, horarios, ubicación y los enlaces exactos a tus redes o plataformas actuales. Puedes añadir, quitar o modificar secciones hasta que <R>refleje tal cual tu cocina</R>.</>,
    visual: <Thumbs />,
  },
];

/** Cómo funciona: encabezado editorial, tres tarjetas de cristal oscuro y cierre con llamadas a la acción. */
export default function HowItWorks() {
  return (
    <main className={`hw ${serif.variable} ${sans.variable}`}>
      <SiteNav />
      <section className="hw-wrap" aria-labelledby="hw-title">
        <p className="hw-eyebrow">Cómo funciona · Estudio digital para restaurantes</p>
        <h1 id="hw-title" className="hw-title">
          Tu restaurante, en su <em>mejor versión digital.</em>
        </h1>
        <p className="hw-intro">
          <R>CUVÉE</R> es un estudio digital creado para restaurantes que buscan <R>elevar su imagen</R> y atraer más
          clientes, tanto a su local como desde internet. Diseñamos sitios web creativos que presentan tu propuesta
          gastronómica de forma única y reúnen en un solo lugar el acceso directo a tus propios canales —tus redes
          sociales, tus plataformas de pedidos o tu contacto— para <R>convertir cada visita en un comensal.</R>
        </p>

        <ol className="hw-cards">
          {CARDS.map((c) => (
            <li key={c.n} className="hw-card">
              <span className="hw-num">{c.n}</span>
              <h2 className="hw-card-title">{c.title}</h2>
              <p className="hw-card-body">{c.body}</p>
              <div className="hw-card-visual">{c.visual}</div>
            </li>
          ))}
        </ol>

        <p className="hw-closing">
          Tú eliges la base. Nosotros la convertimos en <span className="hw-red">tu restaurante.</span>
        </p>
        <div className="hw-actions">
          <Link href="/catalogo" className="hw-btn hw-btn-main">Ver catálogo</Link>
          <Link href="/contacto" className="hw-btn hw-btn-ghost">Contactar</Link>
        </div>
      </section>
    </main>
  );
}
