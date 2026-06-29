import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { ArrowUpRight, Github, Play, Users, Zap, Star } from "lucide-react";

type Project = {
  title: string;
  tag: string;
  blurb: string;
  stack: string[];
  metrics: { icon: typeof Users; label: string; value: string }[];
  demo?: string;
  github?: string;
  size: "lg" | "md" | "sm";
  hue: string;
  visual: "monkey" | "plant" | "abstract1" | "abstract2";
};

const projects: Project[] = [
  {
    title: "Angel Monkey Ecommerce",
    tag: "E-Commerce",
    blurb:
      "Developed a comprehensive eCommerce platform using Next.js, Laravel, and MySQL, delivering a seamless shopping experience.",
    stack: ["Next.js", "Laravel", "MySQL", "AWS S3"],
    metrics: [
      { icon: Zap, label: "Secure Transactions", value: "SSL" },
      { icon: Users, label: "Admin Dashboard", value: "Role-based" },
    ],
    demo: "https://angelmonkey.in/",
    size: "lg",
    hue: "from-[#DD4D06]/30 via-[#ff3d00]/10",
    visual: "monkey",
  },
  {
    title: "The Bodhi Films",
    tag: "CRM & Dynamic Web",
    blurb:
      "A completely dynamic production house website integrated with a powerful CRM panel for comprehensive content monitoring.",
    stack: ["React", "Tailwind", "Laravel", "MySQL"],
    metrics: [
      { icon: Users, label: "CRM Panel", value: "Custom" },
      { icon: Zap, label: "Dynamic Content", value: "Real-time" },
    ],
    demo: "https://thebodhifilms.in/",
    size: "md",
    hue: "from-blue-500/20 via-[#DD4D06]/10",
    visual: "abstract1",
  },
  {
    title: "Plantation At Home",
    tag: "E-Commerce",
    blurb:
      "Comprehensive online nursery plant selling platform utilizing Angular, SCSS, and a Laravel REST API.",
    stack: ["Angular", "Laravel", "MySQL", "Bootstrap"],
    metrics: [
      { icon: Zap, label: "REST API", value: "Scalable" },
      { icon: Star, label: "Responsive", value: "100%" },
    ],
    demo: "#",
    size: "md",
    hue: "from-green-500/20 via-[#DD4D06]/10",
    visual: "plant",
  },
  {
    title: "Tripatakaland Travels",
    tag: "Travel Agency",
    blurb:
      "Dynamic and responsive travel interface with Angular and Tailwind CSS for seamless package browsing.",
    stack: ["Angular", "Laravel", "Tailwind"],
    metrics: [
      { icon: Star, label: "Packages", value: "Dynamic" },
      { icon: Users, label: "Access", value: "Role-based" },
    ],
    demo: "#",
    size: "sm",
    hue: "from-violet-500/20 via-[#DD4D06]/10",
    visual: "abstract2",
  },
];

function Visual({ kind, hue }: { kind: Project["visual"]; hue: string }) {
  return (
    <div className={`absolute inset-0 bg-gradient-to-br ${hue} to-transparent`}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(221,77,6,0.25), transparent 50%), radial-gradient(circle at 80% 80%, rgba(237,122,54,0.15), transparent 55%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden>
        <defs>
          <pattern id={`grid-${kind}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${kind})`} />
      </svg>
      <div className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/40 backdrop-blur">
        <Play className="h-4 w-4 fill-white text-white" />
      </div>
    </div>
  );
}

function ProjectCard({ p, className = "" }: { p: Project; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-colors hover:border-[#DD4D06]/40 ${className}`}
    >
      {/* Media */}
      <div className="relative h-48 w-full overflow-hidden md:h-56">
        <Visual kind={p.visual} hue={p.hue} />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DD4D06]/60 bg-black/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur md:block"
          animate={{
            opacity: hovered ? 1 : 0,
            scale: hovered ? 1 : 0.7,
            left: `${mx.get() * 100 + 50}%`,
            top: `${my.get() * 100 + 50}%`,
          }}
          transition={{ opacity: { duration: 0.2 } }}
        >
          View case →
        </motion.div>
      </div>

      {/* Body */}
      <div className="relative p-6 md:p-7">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[#ED7A36]">{p.tag}</p>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-[26px]">{p.title}</h3>
          <div className="flex gap-2">
            {p.github && (
              <a
                href={p.github}
                aria-label={`${p.title} source on GitHub`}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#DD4D06]/60 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                aria-label={`${p.title} live demo`}
                className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36] text-black transition-transform hover:rotate-45"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-white/65">{p.blurb}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/65">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/45">
                <m.icon className="h-3 w-3 text-[#ED7A36]" /> {m.label}
              </div>
              <p className="mt-1 font-display text-lg font-bold tracking-tight">{m.value}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[90%] py-32 md:py-44">
      <SectionLabel>03 — Selected Work</SectionLabel>

      <div className="grid items-end gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            Things I've quietly
            <br />
            <span className="text-gradient-accent">shipped.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-[15px] leading-relaxed text-white/65 md:justify-self-end">
            A bento of public and proprietary builds — each one earned its
            spot by surviving production, real users, and Monday mornings.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid auto-rows-auto gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4"><ProjectCard p={projects[0]} /></Reveal>
        <Reveal delay={0.05} className="md:col-span-2"><ProjectCard p={projects[1]} /></Reveal>
        <Reveal delay={0.1} className="md:col-span-3"><ProjectCard p={projects[2]} /></Reveal>
        <Reveal delay={0.15} className="md:col-span-3"><ProjectCard p={projects[3]} /></Reveal>
      </div>
    </section>
  );
}