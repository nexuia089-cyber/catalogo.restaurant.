import type { Sketch } from "@/lib/artifacts";

/* ---------- Piezas del esquema (marcadores) ---------- */

const Line = ({ w = "100%", h = 6, strong = false }: { w?: string; h?: number; strong?: boolean }) => (
  <i className={`block rounded-full ${strong ? "bg-[#f4efe8]/55" : "bg-white/15"}`} style={{ width: w, height: h }} />
);
const Btn = ({ solid = false }: { solid?: boolean }) => (
  <i className={`block h-[14px] w-[46px] rounded-[4px] ${solid ? "bg-[#e5323f]/85" : "border border-white/30"}`} />
);
/** Bloque de imagen: degradado cálido con brillo, en lugar de foto real. */
const Img = ({ className = "" }: { className?: string }) => (
  <i className={`art-img block rounded-[6px] ${className}`} />
);
/** Bloque de mapa: rejilla fina con un marcador rojo. */
const MapBox = ({ className = "" }: { className?: string }) => (
  <span className={`art-map relative block rounded-[6px] ${className}`}>
    <i className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-full rotate-45 rounded-[50%_50%_0_50%] bg-[#e5323f] shadow-[0_0_14px_rgba(229,50,63,0.7)]" />
  </span>
);

/** Cinco estrellas de valoración. */
const Stars = () => (
  <span className="flex gap-[3px]">{[0, 1, 2, 3, 4].map((i) => <i key={i} className="h-[6px] w-[6px] rotate-45 rounded-[1px] bg-[#e5323f]/80" />)}</span>
);

export default function SketchView({ kind }: { kind: Sketch }) {
  switch (kind) {
    case "split":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <Img className="h-full" />
          <div className="flex flex-col justify-center gap-2">
            <Line w="80%" h={10} strong />
            <Line w="65%" h={10} strong />
            <Line w="90%" />
            <Line w="70%" />
            <div className="mt-1 flex gap-2"><Btn solid /><Btn /></div>
          </div>
        </div>
      );
    case "bold":
      return (
        <div className="relative h-full p-3">
          <Img className="absolute inset-3 opacity-70" />
          <div className="relative flex h-full flex-col items-center justify-center gap-2">
            <Line w="58%" h={18} strong />
            <Line w="32%" h={5} />
            <div className="mt-1 flex gap-2"><Btn solid /><Btn /></div>
          </div>
        </div>
      );
    case "cards":
      return (
        <div className="flex h-full flex-col gap-2.5 p-3">
          <div className="flex justify-center gap-3"><Line w="34px" h={5} strong /><Line w="34px" h={5} /><Line w="34px" h={5} /></div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-1.5">
                <Img className="flex-1" />
                <Line w="80%" h={5} strong />
                <Line w="60%" h={4} />
              </div>
            ))}
          </div>
        </div>
      );
    case "list":
      return (
        <div className="flex h-full flex-col gap-2.5 p-3">
          <div className="flex justify-center gap-3"><Line w="34px" h={5} strong /><Line w="34px" h={5} /><Line w="34px" h={5} /></div>
          <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex justify-between"><Line w="55%" h={5} strong /><Line w="16%" h={5} strong /></div>
                <Line w="80%" h={4} />
              </div>
            ))}
          </div>
          <div className="flex justify-center"><Btn solid /></div>
        </div>
      );
    case "map":
      return (
        <div className="grid h-full grid-cols-[1.1fr_1fr] gap-3 p-3">
          <MapBox className="h-full" />
          <div className="flex flex-col justify-center gap-2">
            <Line w="85%" h={9} strong />
            <Line w="55%" h={9} strong />
            <Line w="75%" />
            <Line w="50%" />
            <div className="mt-1"><Btn solid /></div>
          </div>
        </div>
      );
    case "compact":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <div className="flex flex-col justify-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-2.5">
            <Line w="50%" h={4} />
            <Line w="70%" h={9} strong />
            <Line w="40%" h={4} />
            <Line w="70%" h={9} strong />
            <Line w="85%" h={4} />
          </div>
          <div className="flex flex-col gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-2">
            <MapBox className="flex-1" />
            <div className="flex items-center justify-between"><Line w="40%" h={5} strong /><Btn solid /></div>
          </div>
        </div>
      );
    case "form":
      return (
        <div className="grid h-full grid-cols-2 gap-3 p-3">
          <div className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-2.5">
            <Line w="60%" h={8} strong />
            {[0, 1, 2].map((i) => <i key={i} className="block h-[12px] rounded-[3px] border border-white/15 bg-black/30" />)}
            <i className="mt-auto block h-[14px] rounded-[4px] bg-[#e5323f]/85" />
          </div>
          <div className="flex flex-col justify-center gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.03] p-1.5">
                <i className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#e5323f]/70" />
                <div className="flex flex-1 flex-col gap-1"><Line w="60%" h={4} strong /><Line w="85%" h={3} /></div>
              </div>
            ))}
          </div>
        </div>
      );
    case "footer":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-3">
          <Line w="38%" h={11} strong />
          <i className="block h-[11px] w-[48%] rounded-full bg-[#e5323f]/75" />
          <div className="mt-1 flex w-full flex-col items-center gap-1.5"><Line w="30%" h={4} /><Line w="40%" h={4} /></div>
          <div className="mt-1 flex gap-2">{[0, 1, 2, 3].map((i) => <i key={i} className="h-4 w-4 rounded-full border border-white/25" />)}</div>
        </div>
      );
    case "slots":
      return (
        <div className="grid h-full grid-cols-[1.15fr_1fr] gap-3 p-3">
          <div className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between"><Line w="45%" h={6} strong /><Line w="18%" h={4} /></div>
            <div className="mt-1 grid flex-1 grid-cols-7 gap-1">
              {Array.from({ length: 28 }, (_, i) => (
                <i key={i} className={`block rounded-[3px] ${i === 17 ? "bg-[#e5323f]/85" : "bg-white/[0.07]"}`} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Line w="55%" h={6} strong />
            <div className="grid grid-cols-2 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} className={`block h-[14px] rounded-[4px] ${i === 2 ? "bg-[#e5323f]/85" : "border border-white/20"}`} />
              ))}
            </div>
            <i className="block h-[12px] rounded-[3px] border border-white/15 bg-black/30" />
            <i className="mt-auto block h-[14px] rounded-[4px] bg-[#e5323f]/85" />
          </div>
        </div>
      );
    case "reviews":
      return (
        <div className="flex h-full flex-col gap-2 p-3">
          <div className="flex justify-center"><Line w="34%" h={8} strong /></div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] p-2">
                <Stars />
                <Line w="95%" h={3} /><Line w="85%" h={3} /><Line w="70%" h={3} />
                <div className="mt-auto flex items-center gap-1.5"><i className="h-3.5 w-3.5 shrink-0 rounded-full bg-white/20" /><Line w="50%" h={4} strong /></div>
              </div>
            ))}
          </div>
        </div>
      );
    case "rating":
      return (
        <div className="grid h-full grid-cols-[0.9fr_1.4fr] items-center gap-3 p-3">
          <div className="flex flex-col items-center gap-1.5 rounded-[6px] border border-white/10 bg-white/[0.03] py-4">
            <span className="text-[26px] font-semibold leading-none text-[#f4efe8]/80">4,9</span>
            <Stars />
            <Line w="50%" h={3} />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[22px] leading-none text-[#e5323f]/80">&ldquo;</span>
            <Line w="95%" h={6} strong /><Line w="80%" h={6} strong />
            <Line w="40%" h={4} />
            <div className="mt-1 flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-[#e5323f]" : "bg-white/25"}`} />)}</div>
          </div>
        </div>
      );
  }
}

