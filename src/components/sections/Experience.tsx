import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { Plus, MapPin, Calendar } from "lucide-react";

const roles = [
  {
    company: "National E-Governance Division (DIC)",
    role: "Software Engineer",
    period: "Jun 2025 — Present",
    location: "New Delhi",
    blurb:
      "Spearheaded the development of web applications using microservices architecture. Managed frontend and backend systems, focusing on performance optimization. Collaborated in an Agile environment, designing RESTful APIs.",
    achievements: [
      "Developed web applications using microservices architecture",
      "Managed frontend and backend systems, focusing on performance",
      "Designed RESTful APIs in an Agile environment",
    ],
    stack: ["Angular", "Ionic", "Microservices", "REST APIs"],
  },
  {
    company: "Simpliaxis Pvt. Ltd",
    role: "Full-Stack Developer",
    period: "Feb 2024 — Jan 2025",
    location: "Remote",
    blurb:
      "Engineered university management systems covering registration, exams, and course management. Implemented role-based access controls for enhanced security.",
    achievements: [
      "Engineered comprehensive university management systems",
      "Implemented role-based access controls",
      "Covered registration, exams, and course management modules",
    ],
    stack: ["Agile", "Role-based Access"],
  },
  {
    company: "Volmint Technology",
    role: "Full-Stack Developer",
    period: "Dec 2022 — Jan 2023",
    location: "Delhi NCR",
    blurb:
      "Engineered university management systems covering registration, exams, and course management. Managed backend development and implemented role-based access controls for enhanced security. Embraced Agile methodologies to optimize project management.",
    achievements: [
      "Managed backend development for scale and reliability",
      "Implemented role-based access controls for enhanced security",
      "Embraced Agile methodologies to optimize project management",
    ],
    stack: ["Agile", "Role-based Access"],
  },
  {
    company: "Globussoft Pvt. Ltd",
    role: "Software Developer",
    period: "Sep 2021 — Oct 2022",
    location: "Bengaluru",
    blurb:
      "Contributed to the development of client-facing applications with a focus on responsive design and user accessibility. Assisted in building and maintaining REST APIs and supported Docker-based deployments with CI/CD configurations.",
    achievements: [
      "Contributed to client-facing applications with focus on responsive design",
      "Assisted in building and maintaining robust REST APIs",
      "Supported Docker-based deployments with CI/CD configurations",
    ],
    stack: ["REST APIs", "Docker", "CI/CD"],
  },
];

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="relative mx-auto max-w-[90%] py-16 md:py-24">
      <SectionLabel>02 — Experience</SectionLabel>

      <div className="grid items-end gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            A trail of <span className="text-gradient-accent">shipped systems.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-[15px] leading-relaxed text-white/65 md:justify-self-end">
            Three companies, one obsession: building things that earn their
            keep. Tap a role to expand the receipts.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-20">
        {/* Vertical line */}
        <span
          aria-hidden
          className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-[#DD4D06]/60 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <ul className="space-y-6">
          {roles.map((r, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={r.company} delay={i * 0.08}>
                <div className="relative pl-12 md:pl-0">
                  {/* Dot */}
                  <span
                    aria-hidden
                    className="absolute left-[11px] top-7 grid h-4 w-4 place-items-center rounded-full border border-[#DD4D06]/60 bg-[#0b0b0b] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DD4D06] shadow-[0_0_12px_#DD4D06]" />
                  </span>

                  <div className={`md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={i % 2 ? "md:pl-10" : "md:pr-10 md:text-right"}>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ED7A36]">{r.period}</p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{r.company}</h3>
                      <p className="mt-1 text-sm text-white/65">{r.role}</p>
                      <p className={`mt-2 inline-flex items-center gap-1.5 text-xs text-white/45 ${i % 2 ? "" : "md:flex-row-reverse"}`}>
                        <MapPin className="h-3 w-3" /> {r.location}
                      </p>
                    </div>

                    <div className={i % 2 ? "md:pr-10" : "md:pl-10"}>
                      <motion.button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-left backdrop-blur-sm transition-colors hover:border-[#DD4D06]/40"
                        data-magnetic
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-[14px] leading-relaxed text-white/75">{r.blurb}</p>
                          <span
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-transform duration-500"
                            style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                          >
                            <Plus className="h-4 w-4" />
                          </span>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-6 border-t border-white/10 pt-5">
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45">
                                  Highlights
                                </p>
                                <ul className="mt-3 space-y-2">
                                  {r.achievements.map((a) => (
                                    <li key={a} className="flex items-start gap-3 text-[13px] text-white/75">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#DD4D06]" />
                                      {a}
                                    </li>
                                  ))}
                                </ul>
                                <div className="mt-5 flex flex-wrap gap-2">
                                  {r.stack.map((t) => (
                                    <span
                                      key={t}
                                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/70"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DD4D06]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.2}>
          <div className="mt-10 flex items-center gap-3 pl-12 text-xs text-white/40 md:justify-center md:pl-0">
            <Calendar className="h-3.5 w-3.5" /> 2021 — Today · And still shipping.
          </div>
        </Reveal>
      </div>
    </section>
  );
}