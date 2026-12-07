/**
 * Sello circular. El anillo de texto (SVG textPath) gira despacio; "CUVÉE" queda fijo.
 * Va bajo el collage, en la esquina inferior derecha, con un leve halo rubí.
 */
export default function Seal() {
  const text = "EDICIÓN ÚNICA · LISTA PARA USAR · ";
  return (
    <div
      aria-label="CUVÉE. Edición única, lista para usar"
      role="img"
      className="pointer-events-none seal-size shrink-0 -rotate-12 drop-shadow-[0_0_22px_rgba(232,64,95,0.22)]"
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path id="seal-circle" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="rgba(11,3,5,0.88)" stroke="var(--color-ruby-bright)" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="var(--color-ruby-bright)" strokeOpacity="0.6" strokeWidth="0.8" />
        {/* Anillo giratorio. textLength reparte el texto para que cierre exactamente la circunferencia (2π·75 ≈ 471). */}
        <g className="seal-ring">
          <text fill="var(--color-ruby-bright)" fontSize="15" fontWeight="600" fontFamily="var(--font-sans)">
            <textPath href="#seal-circle" textLength="468" lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
        {/* Centro fijo */}
        <text x="100" y="109" textAnchor="middle" fill="var(--color-cream)" fontSize="27" letterSpacing="2" fontFamily="var(--font-serif)">
          CUVÉE
        </text>
      </svg>
    </div>
  );
}
