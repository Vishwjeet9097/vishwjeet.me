import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost";

export function MagneticButton({
  children,
  variant = "primary",
  onClick,
  href,
  icon = true,
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  onClick?: () => void;
  href?: string;
  icon?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "group relative inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-300 will-change-transform";
  const styles =
    variant === "primary" ? "text-white" : "text-white/85 hover:text-white";

  const inner = (
    <span className="relative z-10 inline-flex items-center gap-3">
      <span>{children}</span>
      {icon && (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#1a0a00] transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      )}
    </span>
  );

  const bg =
    variant === "primary" ? (
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(135deg,#ff6a00 0%,#ff9f45 100%)",
          boxShadow:
            "0 10px 40px -10px rgba(255,106,0,0.6), 0 0 80px -20px rgba(255,106,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3)",
        }}
      />
    ) : (
      <span
        aria-hidden
        className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md"
      />
    );

  const content = (
    <motion.div
      ref={ref}
      data-magnetic
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      {bg}
      {inner}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }
  return content;
}