import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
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
        className="flex items-center justify-between rounded-full border border-foreground/10 bg-background/40 px-4 py-2 backdrop-blur-xl transition-all duration-500"
        style={{
          paddingLeft: scrolled ? "0.75rem" : "1.25rem",
          paddingRight: scrolled ? "0.5rem" : "0.75rem",
          boxShadow: scrolled
            ? "0 20px 40px -15px rgba(221,77,6,0.15), 0 10px 20px -5px rgba(0,0,0,0.05), inset 0 1px 0 var(--color-border)"
            : "inset 0 1px 0 var(--color-border)",
        }}
      >
        <Link to="/" className="flex items-center gap-2 pl-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36] text-[11px] font-black text-background">
            VK
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight md:inline">
            VISHWJEET
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.href}
                className="relative inline-flex items-center rounded-full px-4 py-2 text-[13px] font-medium text-foreground/70 transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/contact">
            <MagneticButton className="!py-2.5 !px-5 !text-[13px]">
              Let's Build
            </MagneticButton>
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative grid h-10 w-10 place-items-center rounded-full border border-foreground/10 bg-foreground/5 text-foreground/70 transition-colors hover:text-foreground"
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}