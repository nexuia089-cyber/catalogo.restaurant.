/** Sello circular (en flujo normal, debajo del collage, para no invadir nunca las portadas) con texto sobre un trazado (SVG textPath), rotado y con giro lento. */
export default function Seal() {
  const text = "ENTREGA EN 48H • MENÚ & RESERVAS INCLUIDOS • ";
  return (
    <div
      aria-label="Entrega en 48 horas. Menú y reservas incluidos"
      role="img"
      className="pointer-events-none h-24 w-24 shrink-0 -rotate-12 md:h-32 md:w-32"
    >
      <svg viewBox="0 0 200 200" className="seal-spin h-full w-full">
        <defs>
          <path id="seal-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="rgba(11,3,5,0.7)" stroke="var(--color-ruby)" strokeWidth="1" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="var(--color-ruby)" strokeOpacity="0.5" strokeWidth="0.8" />
        <text fill="var(--color-ruby)" fontSize="14.5" letterSpacing="2.4" fontFamily="var(--font-sans)">
          <textPath href="#seal-circle">{text}</textPath>
        </text>
        <text x="100" y="112" textAnchor="middle" fill="var(--color-ruby)" fontSize="34" fontFamily="var(--font-serif)">
          48h
        </text>
      </svg>
    </div>
  );
}
