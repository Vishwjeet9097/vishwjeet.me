import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Star, ArrowDown, Sparkles, ArrowUpRight } from "lucide-react";
import portrait from "@/assets/me.svg";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  "EXPERIENCE",
  "15+ DELIVERIES",
  "99% POSITIVE REVIEWS",
  "4 YEARS",
  "FULL STACK",
  "MICROSERVICES",
];

const avatarColors = ["#DD4D06", "#ED7A36", "#a03502", "#ffa46b", "#c74203"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[100svh] w-full flex-col overflow-hidden pt-20 md:pt-24"
    >
      {/* ── Ambient glows ──────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-[55%] h-[85vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[140px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(221,77,6,0.45), rgba(180,60,5,0.15) 45%, transparent 75%)",
          }}
        />
        <div
          className="absolute -right-[5vw] top-[10%] h-[50vh] w-[40vw] rounded-full opacity-30 blur-[100px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(237,122,54,0.3), transparent 70%)",
          }}
        />
      </div>

      {/* ── PORTRAIT ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.6, ease, delay: 0.1 }}
        className="pointer-events-none absolute bottom-[12svh] left-1/2 z-20 flex w-full -translate-x-1/2 justify-center md:bottom-0"
      >
        <img
          src={portrait}
          alt="Vishwjeet Kumar"
          width={469}
          height={532}
          className="relative z-10 max-h-[85svh] w-[min(600px,110vw)] object-contain object-bottom md:max-h-[85vh] md:w-[min(650px,60vw)] lg:w-[min(750px,50vw)]"
          style={{
            filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.65)) drop-shadow(0 0 60px rgba(221,77,6,0.15))",
            maskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.3) 85%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.3) 85%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* ══════════════════════════════════════════════════════
          HERO COMPOSITION — spans remaining height before marquee
          ══════════════════════════════════════════════════════ */}
      <div className="relative mx-auto flex w-full max-w-[90%] flex-1 flex-col pb-8 md:pb-12">

        {/* UPPER AREA: Title */}
        <div className="relative mt-2 flex flex-1 flex-col justify-start md:mt-12 md:justify-center lg:mt-16">

          {/* Premium "Hi, I am" Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.25 }}
            className="relative z-40 mx-auto mb-4 inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md md:mb-4 md:ml-1 md:px-5 md:py-2.5"
          >
            {/* Pulsing indicator dot */}
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ED7A36] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DD4D06]"></span>
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-white/80 md:text-[11px]">
              Hi, I am
            </span>
          </motion.div>

          {/* ─── SINGLE CENTERED NAME ──────── */}
          <div className="relative z-10 flex w-full items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease, delay: 0.3 }}
              className="flex w-full flex-col items-center px-2 md:w-auto md:px-0"
            >
              <h1
                className="w-full text-center font-hero text-[clamp(76px,24vw,460px)] uppercase leading-[0.8] tracking-tight md:text-[clamp(122px,29vw,460px)]"
                style={{
                  fontWeight: 400,
                  background: "linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.7) 60%, rgba(237,122,54,0.3) 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                <span className="block md:inline">Vishwjeet</span>
                <span className="block md:inline md:ml-6">Kumar</span>
              </h1>
            </motion.div>
          </div>

        </div>

        {/* ─── BOTTOM ROW: CTA & Social Proof ──────── */}
        {/* DESKTOP ROW */}
        <div className="relative z-30 mt-auto hidden flex-col justify-between gap-10 md:flex md:flex-row md:items-end">

          {/* Bottom Left */}
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center md:mx-0 md:items-start md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.8 }}
              className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ED7A36]"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              Trusted by 15+ clients
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.9 }}
              className="font-hero text-[clamp(28px,4vw,56px)] leading-[1] uppercase tracking-normal"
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

          {/* Bottom Right: Social proof card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease, delay: 1.25 }}
            style={{ animation: "float-slow 7s ease-in-out infinite" }}
            className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl md:mx-0 md:w-72 lg:w-80"
          >
            <div className="relative p-5">
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background: "linear-gradient(145deg, rgba(18,8,0,0.95) 0%, rgba(60,20,5,0.9) 40%, rgba(221,77,6,0.3) 100%)",
                  border: "1px solid rgba(237,122,54,0.15)",
                  backdropFilter: "blur(24px) saturate(150%)",
                }}
              />
              <div className="mb-4 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {avatarColors.map((color, i) => (
                    <div
                      key={i}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#120800] text-[9px] font-bold text-white lg:h-9 lg:w-9 lg:text-[10px]"
                      style={{ background: color, zIndex: 5 - i }}
                    >
                      {["V", "I", "S", "H", "U"][i]}
                    </div>
                  ))}
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#DD4D06] to-[#ED7A36] shadow-[0_4px_16px_-2px_rgba(221,77,6,0.5)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>

              <p className="font-sans text-[13px] font-medium leading-snug text-white/90 lg:text-[14px]">
                <span className="font-bold text-[#ED7A36]">99.6%</span> Of My
                Clients Are Satisfied —{" "}
                <span className="text-white/65">Be One Of Them Today.</span>
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#DD4D06] to-[#ED7A36] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_6px_24px_-4px_rgba(221,77,6,0.5)] lg:text-[11px]">
                  Free Consultation
                </span>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/75 backdrop-blur-sm lg:text-[11px]">
                  24h Response
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* MOBILE ROW */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 20 }}
          transition={{ duration: 1, ease, delay: 0.8 }}
          className="relative z-30 mt-auto flex flex-col items-center gap-3 pb-0 pt-10 -mb-8 md:hidden"
        >
          {/* Social Proof Avatars */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center -space-x-2.5">
              {avatarColors.map((color, i) => (
                <div
                  key={i}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-[2.5px] border-[#120800] text-[9px] font-bold text-white shadow-lg"
                  style={{ background: color, zIndex: 5 - i }}
                >
                  {["V", "I", "S", "H", "U"][i]}
                </div>
              ))}
              <div className="relative z-0 flex h-[34px] w-[34px] items-center justify-center rounded-full border-[2.5px] border-[#120800] bg-white text-black shadow-lg">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </div>
            </div>

            <div className="mt-1 flex items-center gap-1 font-sans text-[11px] font-medium text-white/90">
              <Sparkles className="h-3 w-3 text-[#ED7A36]" />
              Trusted by 15+ clients
            </div>
          </div>

          {/* Heading */}
          <h2 className="px-2 text-center font-hero text-[24px] leading-[1.05] tracking-tight text-white drop-shadow-md">
            Websites that turn<br />visitors into paying clients
          </h2>

          {/* Mobile CTA */}
          <div className="mt-2 w-full px-8">
            <a href="#contact" className="flex h-[45px] w-full items-center justify-between rounded-full bg-gradient-to-r from-[#DD4D06] to-[#ED7A36] pl-6 pr-1.5 font-sans text-[14px] font-semibold text-white shadow-[0_6px_24px_-4px_rgba(237,122,54,0.6)] transition-transform active:scale-95">
              Start a project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#DD4D06]">
                <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════
          BOTTOM MARQUEE
          ══════════════════════════════════════════════════════ */}
      <div className="relative z-30 mt-auto border-t border-white/[0.06] bg-white/[0.02]">
        <div className="relative w-full overflow-hidden py-5 md:py-7">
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
                    className="flex items-center gap-10 px-8 font-hero text-[clamp(28px,4.5vw,56px)] uppercase tracking-[0.03em] text-white/60 md:gap-14 md:px-14"
                  >
                    <span>{stat}</span>
                    <Sparkles className="h-5 w-5 text-[#DD4D06] md:h-6 md:w-6" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#120800] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#120800] to-transparent" />
        </div>
      </div>
    </section>
  );
}