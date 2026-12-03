import { ArrowDown, ChefHat } from "lucide-react";
import Catalog from "@/components/Catalog";
import RestoreButton from "@/components/RestoreButton";

export default function Home() {
  return (
    <main>
      <header className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-ink/80 to-ink" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-gold">
            <ChefHat size={14} /> Mesa Digital · Agencia
          </span>
          <h1 className="mt-8 font-serif text-5xl font-semibold leading-tight md:text-7xl">
            Webs exclusivas para <span className="text-gold">restaurantes</span>, listas para usar
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-stone-300">
            Diseños premium con menú digital, reservas y mapa. Cada web se vende una sola vez: la que elijas será solo tuya.
          </p>
          <a
            href="#catalogo"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-black transition hover:brightness-110"
          >
            Ver catálogo <ArrowDown size={18} />
          </a>
        </div>
      </header>

      <Catalog />

      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-stone-500">
        <p>© {new Date().getFullYear()} Mesa Digital. Webs exclusivas para restaurantes.</p>
        <div className="mt-4">
          <RestoreButton />
        </div>
      </footer>
    </main>
  );
}
