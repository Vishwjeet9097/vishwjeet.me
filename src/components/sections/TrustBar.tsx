import { Sparkles } from "lucide-react";

const items = [
  "4+ YEARS EXPERIENCE",
  "15+ PROJECTS DELIVERED",
  "99% CLIENT SATISFACTION",
  "ENTERPRISE GRADE",
  "REACT & NEXT.JS",
  "FULL STACK",
  "MICROSERVICES",
  "GOV-GRADE SECURITY",
  "AGILE WORKFLOW",
];

export function TrustBar() {
  return (
    <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-6 backdrop-blur-sm">
      <div className="relative w-full overflow-hidden">
        <div
          className="flex w-max gap-0 whitespace-nowrap"
          style={{ animation: "marquee 45s linear infinite" }}
        >
          {[0, 1].map((pass) => (
            <div
              key={pass}
              className="flex shrink-0 items-center gap-0"
              aria-hidden={pass === 1}
            >
              {items.map((it, i) => (
                <span
                  key={`${pass}-${i}`}
                  className="flex items-center gap-8 px-8 font-display text-[14px] font-bold uppercase tracking-[0.22em] text-white/40 md:text-[15px]"
                >
                  <span>{it}</span>
                  <Sparkles className="h-3.5 w-3.5 text-[#DD4D06]" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#120800] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#120800] to-transparent" />
      </div>
    </section>
  );
}