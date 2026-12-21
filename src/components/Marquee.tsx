import { EXPERIENCES } from "@/lib/data";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...EXPERIENCES, ...EXPERIENCES];
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-10 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {items.map((e, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl font-medium md:text-5xl">
            <span className={i % 2 ? "text-white/90" : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.6)]"}>{e}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-sun" fill="currentColor" aria-hidden>
              <path d="M21 3 3 10.5l6 2.5 2.5 6L21 3Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Experiences" className="relative space-y-4 border-y border-white/10 bg-navy-900 py-8 md:py-12">
      <Row />
      <Row reverse />
    </section>
  );
}
