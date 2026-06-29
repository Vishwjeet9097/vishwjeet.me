import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { Code2, Rocket, Sparkles, ShieldCheck } from "lucide-react";

const stats = [
  { value: 5, suffix: "+", label: "Years experience" },
  { value: 20, suffix: "+", label: "Projects delivered" },
  { value: 99, suffix: "%", label: "Client satisfaction" },
  { value: 100, suffix: "%", label: "Remote work style" },
];

const pillars = [
  {
    icon: Code2,
    title: "Engineering rigor",
    body: "Type-safe React, clean architectures, and battle-tested patterns. Every commit is reviewed against performance, security, and accessibility budgets.",
  },
  {
    icon: ShieldCheck,
    title: "Government-grade trust",
    body: "Built compliance-aware systems for India's public sector — audit trails, RBAC, and resilient APIs that survive real-world load and scrutiny.",
  },
  {
    icon: Rocket,
    title: "Ship velocity",
    body: "From scoping to deploy in days, not quarters. Microservice-friendly backends and component-driven frontends that compound over time.",
  },
  {
    icon: Sparkles,
    title: "Design sensibility",
    body: "Pixel-quiet interfaces that feel calm and considered. Motion that earns its place. The kind of polish enterprise products usually skip.",
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const display = Number.isInteger(value) ? Math.round(n).toString() : n.toFixed(1);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[90%] py-16 md:py-24">
      <SectionLabel>01 — About</SectionLabel>

      {/* Split editorial */}
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#ED7A36]">
              Software Engineer · India
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl">
              Quiet code.
              <br />
              <span className="text-gradient-accent">Loud results.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 h-px w-24 bg-gradient-to-r from-[#DD4D06] to-transparent" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-foreground/65">
              Dedicated software engineer with a solid background in developing reliable, high-performance systems. Skilled at solving complex technical problems and creating innovative solutions that drive business growth.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-foreground/65">
              Specialized in Next.js, Tailwind CSS, Laravel & microservices. Currently shipping at National E-Governance Division (DIC). Previously built government-scale platforms at Volmint and e-commerce systems at Globussoft.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm md:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(221,77,6,0.25), transparent 70%)" }}
              />
              <p className="font-display text-2xl font-medium leading-snug text-white/90 md:text-[28px]">
                "I treat every system as a long-lived organism. Code that's
                <span className="text-[#ED7A36]"> easy to delete</span>,
                interfaces that <span className="text-[#ED7A36]">forgive humans</span>,
                and architectures that <span className="text-[#ED7A36]">survive Mondays</span>."
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36]" />
                <div>
                  <p className="text-sm font-semibold">Vishwjeet Kumar</p>
                  <p className="text-xs text-white/50">MCA · Software Engineer</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Animated stats */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.05}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-500 hover:border-[#DD4D06]/40 hover:bg-white/[0.04]">
                  <p className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-white/55">{s.label}</p>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle, rgba(221,77,6,0.3), transparent 70%)" }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="mt-24 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm"
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-[#DD4D06]/30 bg-[#DD4D06]/10 text-[#ED7A36] transition-colors group-hover:border-[#DD4D06]/60">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{p.body}</p>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DD4D06]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}