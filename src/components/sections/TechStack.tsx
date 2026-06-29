import { motion } from "framer-motion";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";

const groups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vue.js"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Laravel", "Express", "tRPC", "GraphQL", "REST"],
  },
  {
    label: "Data & Infra",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Docker", "AWS"],
  },
  {
    label: "Tooling",
    items: ["Git", "Vite", "Vitest", "Playwright", "Figma", "Linear"],
  },
];

export function TechStack() {
  return (
    <section id="tech" className="relative mx-auto max-w-[90%] py-32 md:py-44">
      <SectionLabel>05 — Tech Stack</SectionLabel>

      <div className="grid items-end gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            The tools I
            <br />
            <span className="text-gradient-accent">reach for.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-[15px] leading-relaxed text-white/65 md:justify-self-end">
            A boring stack on purpose — chosen for longevity, hireability,
            and predictable production behavior. Sharp edges only where they
            earn it.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, gi) => (
          <Reveal key={g.label} delay={gi * 0.06}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-colors hover:border-[#DD4D06]/40">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle, rgba(221,77,6,0.3), transparent 65%)" }}
              />
              <div className="relative flex items-center justify-between">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[#ED7A36]">
                  0{gi + 1} — {g.label}
                </p>
                <span className="h-1.5 w-1.5 rounded-full bg-[#DD4D06] shadow-[0_0_10px_#DD4D06]" />
              </div>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {g.items.map((t, ti) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: gi * 0.05 + ti * 0.04 }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-white/80 transition-colors hover:border-[#DD4D06]/50 hover:text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36]" />
                      {t}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}