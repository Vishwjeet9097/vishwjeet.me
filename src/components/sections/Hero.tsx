import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Star, ArrowDown, Sparkles } from "lucide-react";
import portrait from "@/assets/portrait.png";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  "EXPERIENCE",
  "15+ DELIVERIES",
  "99% POSITIVE REVIEWS",
  "4 YEARS",
  "FULL STACK",
  "MICROSERVICES",
];

const avatarColors = ["#ff6a00", "#ff9f45", "#d44a00", "#ffba73", "#e05e00"];

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const nameX = useTransform(sx, (v) => v * -10);
  const nameY = useTransform(sy, (v) => v * -6);
  const portraitX = useTransform(sx, (v) => v * 8);
  const portraitY = useTransform(sy, (v) => v * 5);
  const cardX = useTransform(sx, (v) => v * 16);
  const cardY = useTransform(sy, (v) => v * 10);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen w-full flex-col overflow-hidden"
    >
      {/* ── Ambient glows ──────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-[55%] h-[85vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[140px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,106,0,0.55), rgba(255,70,0,0.18) 45%, transparent 75%)",
          }}
        />
        <div
          className="absolute -right-[5vw] top-[10%] h-[50vh] w-[40vw] rounded-full opacity-30 blur-[100px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,150,60,0.4), transparent 70%)",
          }}
        />
      </div>

      {/* ══════════════════════════════════════════════════════
          HERO COMPOSITION
          ══════════════════════════════════════════════════════ */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pt-24 md:px-10 lg:px-20">

        {/* ─── "Hi, I am" — italic serif, warm ────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.25 }}
          className="relative z-40 mt-auto mb-1 font-hero text-[clamp(16px,2.2vw,26px)] italic text-[#ff9f45] md:mb-2"
        >
          Hi, I am
        </motion.p>

        {/* ─── NAME + PORTRAIT COMPOSITION ────────────────── */}
        <div className="relative flex-1">

          {/*
           * GIANT NAME — single word, full width
           * Uses width: 100% + text-align: justify trick to stretch across
           */}
          <motion.div
            aria-hidden
            style={{ x: nameX, y: nameY }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 select-none"
          >
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.3, ease, delay: 0.3 }}
                className="font-hero whitespace-nowrap leading-[0.82]"
                style={{
                  fontSize: "clamp(90px, 18vw, 300px)",
                  fontWeight: 400, /* DM Serif Display only has 400 but it's naturally bold */
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.8) 40%, rgba(255,180,90,0.35) 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  letterSpacing: "-0.02em",
                }}
              >
                Vishwjeet
              </motion.h1>
            </div>
          </motion.div>

          {/*
           * PORTRAIT — centered, ON TOP of name (z-20)
           */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.6, ease, delay: 0.1 }}
            style={{ x: portraitX, y: portraitY }}
            className="relative z-20 mx-auto w-[min(400px,60vw)] md:w-[min(440px,42vw)] lg:w-[min(470px,32vw)]"
          >
            <div
              className="pointer-events-none absolute inset-0 -z-10 scale-125"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 60%, rgba(255,106,0,0.5) 0%, rgba(255,106,0,0.08) 55%, transparent 80%)",
                filter: "blur(50px)",
              }}
            />
            <img
              src={portrait}
              alt="Vishwjeet Kumar"
              width={1024}
              height={1280}
              className="relative z-10 w-full select-none object-contain"
              style={{
                filter:
                  "drop-shadow(0 20px 50px rgba(0,0,0,0.65)) drop-shadow(0 0 60px rgba(255,106,0,0.2))",
                maskImage:
                  "linear-gradient(to bottom, black 55%, rgba(0,0,0,0.35) 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 55%, rgba(0,0,0,0.35) 82%, transparent 100%)",
              }}
              draggable={false}
            />
          </motion.div>

          {/* ─── BOTTOM-LEFT: badge + tagline + CTAs ──────── */}
          <div className="absolute bottom-6 left-0 z-30 flex max-w-md flex-col gap-4 md:bottom-10 lg:bottom-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.8 }}
              className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ff9f45]"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              Trusted by 15+ clients
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.9 }}
              className="font-hero text-[clamp(24px,3.8vw,48px)] leading-[1.1]"
            >
              Systems that turn
              <br />
              visitors into clients
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 1.1 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#contact">Start a Project</MagneticButton>
              <MagneticButton href="#projects" variant="ghost" icon={false}>
                <span className="inline-flex items-center gap-2">
                  View My Work
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                </span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* ─── BOTTOM-RIGHT: Social proof card ─────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease, delay: 1.25 }}
            style={{
              x: cardX,
              y: cardY,
              animation: "float-slow 7s ease-in-out infinite",
            }}
            className="absolute bottom-10 right-0 z-30 hidden w-[280px] overflow-hidden rounded-2xl md:block lg:right-4 lg:bottom-14 lg:w-[300px]"
          >
            {/* dark-to-warm gradient bg matching reference */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(145deg, rgba(25,18,12,0.95) 0%, rgba(60,32,10,0.9) 40%, rgba(180,80,20,0.55) 100%)",
                border: "1px solid rgba(255,140,60,0.15)",
                backdropFilter: "blur(24px) saturate(150%)",
              }}
            />

            <div className="relative z-10 p-5">
              {/* Avatar row + arrow icon */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {avatarColors.map((color, i) => (
                    <div
                      key={i}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1a1208] text-[9px] font-bold text-white"
                      style={{ background: color, zIndex: 5 - i }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ff6a00] to-[#ff9f45] shadow-[0_4px_16px_-2px_rgba(255,106,0,0.5)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>

              <p className="text-[13px] font-medium leading-snug text-white/90">
                <span className="font-bold text-[#ff9f45]">99.6%</span> Of My
                Clients Are Satisfied —{" "}
                <span className="text-white/65">Be One Of Them Today.</span>
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#ff6a00] to-[#ff9f45] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_6px_24px_-4px_rgba(255,106,0,0.5)]">
                  Free Consultation
                </span>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/75 backdrop-blur-sm">
                  24h Response
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          BOTTOM MARQUEE — large serif, matching reference
          ══════════════════════════════════════════════════════ */}
      <div className="relative z-30 border-t border-white/[0.06] bg-white/[0.02]">
        <div className="relative w-full overflow-hidden py-6 md:py-8">
          <div
            className="flex w-max gap-0 whitespace-nowrap"
            style={{ animation: "marquee 30s linear infinite" }}
          >
            {[0, 1].map((pass) => (
              <div
                key={pass}
                className="flex shrink-0 items-center gap-0"
                aria-hidden={pass === 1}
              >
                {stats.map((stat, i) => (
                  <span
                    key={`${pass}-${i}`}
                    className="flex items-center gap-10 px-10 font-hero text-[clamp(24px,4.5vw,56px)] uppercase tracking-[0.03em] text-white/50 md:gap-14 md:px-14"
                  >
                    <span>{stat}</span>
                    <Sparkles className="h-5 w-5 text-[#ff6a00] md:h-6 md:w-6" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#090909] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#090909] to-transparent" />
        </div>
      </div>
    </section>
  );
}