import { motion } from "framer-motion";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { Code, Layout, Server, Cog, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Product Frontends",
    body: "React & Next.js interfaces engineered for speed, accessibility, and design polish. Component systems your team will actually reuse.",
    bullets: ["Design systems", "Motion & micro-interactions", "Core Web Vitals"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    body: "Laravel, Node, and Postgres backends with clean domains, typed contracts, and observability that pages you only when it matters.",
    bullets: ["REST & GraphQL", "Auth & RBAC", "Queues & jobs"],
  },
  {
    icon: Code,
    title: "Full-Stack Builds",
    body: "Idea → deployed product. I own the stack end-to-end, with the discipline of a senior engineer and the speed of a founder.",
    bullets: ["MVP in weeks", "Type-safe end-to-end", "CI/CD on day one"],
  },
  {
    icon: Cog,
    title: "Performance & Audits",
    body: "Diagnostic deep-dives for slow apps and shaky systems. You'll get a prioritized plan and the engineering muscle to execute it.",
    bullets: ["Performance budgets", "Security review", "Architecture refactors"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-32 md:py-44">
      <SectionLabel>04 — Services</SectionLabel>

      <div className="grid items-end gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            How I can
            <br />
            <span className="text-gradient-accent">help your team.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-[15px] leading-relaxed text-white/65 md:justify-self-end">
            Four ways I plug in — as a hired gun, a long-term partner, or a
            second pair of senior eyes on the architecture you already have.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm transition-colors hover:border-[#ff6a00]/40"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle, rgba(255,106,0,0.35), transparent 65%)" }}
              />
              <div className="relative flex items-start justify-between gap-6">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#ff6a00]/30 bg-[#ff6a00]/10 text-[#ff8c42] transition-all group-hover:border-[#ff6a00]/60 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-transform duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight md:text-[26px]">{s.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/65">{s.body}</p>

              <ul className="mt-6 grid gap-2 border-t border-white/10 pt-5 sm:grid-cols-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-[12px] text-white/65">
                    <span className="h-1 w-1 rounded-full bg-[#ff6a00]" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}