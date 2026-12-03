/**
 * Sello circular. El anillo de texto (SVG textPath) gira despacio; "LIVE" y su punto quedan fijos.
 * Va en flujo normal bajo el collage, en la esquina inferior derecha: nunca toca las portadas.
 */
export default function Seal() {
  const text = "INSTALACIÓN INMEDIATA • WEB LISTA PARA USAR • ";
  return (
    <div
      aria-label="Live. Instalación inmediata, web lista para usar"
      role="img"
      className="pointer-events-none h-28 w-28 shrink-0 -rotate-12 md:h-32 md:w-32"
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path id="seal-circle" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="rgba(11,3,5,0.7)" stroke="var(--color-ruby)" strokeWidth="1" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="var(--color-ruby)" strokeOpacity="0.5" strokeWidth="0.8" />
        {/* Anillo giratorio. textLength reparte el texto para que cierre exactamente la circunferencia (2π·75 ≈ 471). */}
        <g className="seal-ring">
          <text fill="var(--color-ruby)" fontSize="13" fontFamily="var(--font-sans)">
            <textPath href="#seal-circle" textLength="468" lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
        {/* Centro fijo */}
        <circle cx="100" cy="82" r="3.5" fill="var(--color-ruby)" className="seal-dot" />
        <text x="100" y="116" textAnchor="middle" fill="var(--color-ruby)" fontSize="32" letterSpacing="3" fontFamily="var(--font-serif)">
          LIVE
        </text>
      </svg>
    </div>
  );
}
