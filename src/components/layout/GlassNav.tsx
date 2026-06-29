import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "#contact" },
];

export function GlassNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed left-1/2 top-4 z-50 -translate-x-1/2 px-4"
      style={{ width: "min(1280px, calc(100% - 1rem))" }}
    >
      <nav
        className="flex items-center justify-between rounded-full border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-xl transition-all duration-500"
        style={{
          paddingLeft: scrolled ? "0.75rem" : "1.25rem",
          paddingRight: scrolled ? "0.5rem" : "0.75rem",
          boxShadow: scrolled
            ? "0 10px 40px -20px rgba(221,77,6,0.35), inset 0 1px 0 rgba(255,255,255,0.08)"
            : "inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        <a href="#top" className="flex items-center gap-2 pl-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36] text-[11px] font-black text-black">
            VK
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight md:inline">
            VISHWJEET
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="relative inline-flex items-center rounded-full px-4 py-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <MagneticButton href="#contact" className="!py-2.5 !px-5 !text-[13px]">
          Let's Build
        </MagneticButton>
      </nav>
    </motion.header>
  );
}