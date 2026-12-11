import Link from "next/link";

/**
 * Barra superior: identidad CUVÉE a la izquierda; "Cómo funciona" y "Contacto" a la derecha.
 * `artifacts` añade el enlace "Artefactos" (en todas las páginas salvo la portada).
 */
export default function SiteNav({ artifacts = true }: { artifacts?: boolean }) {
  return (
    <nav className="relative z-30 flex items-center justify-between px-6 pt-6 md:px-14">
      <Link href="/" className="font-serif text-2xl tracking-[0.12em] text-ruby" aria-label="CUVÉE, inicio">
        CUVÉE
      </Link>
      <div className="flex items-center gap-5 text-sm text-ruby md:gap-9">
        {artifacts && <Link href="/catalogo#artefactos" className="hidden transition hover:text-cream sm:inline">Artefactos</Link>}
        <Link href="/como-funciona" className="transition hover:text-cream">Cómo funciona</Link>
        <Link href="/contacto" className="rounded-full border border-ruby px-5 py-2 transition hover:bg-ruby hover:text-cream">Contacto</Link>
      </div>
    </nav>
  );
}
