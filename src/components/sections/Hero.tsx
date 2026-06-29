import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Star, ArrowUpRight } from "lucide-react";
import portrait from "@/assets/portrait.png";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const ghostX = useTransform(sx, (v) => v * -30);
  const ghostY = useTransform(sy, (v) => v * -20);
  const portraitX = useTransform(sx, (v) => v * 18);
  const portraitY = useTransform(sy, (v) => v * 12);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-6 pb-12 pt-36 md:px-10 md:pt-40 lg:px-20 lg:pt-32"
    >
      {/* Outline ghost word */}
      <motion.div
        aria-hidden
        style={{ x: ghostX, y: ghostY }}
        className="pointer-events-none absolute inset-x-0 top-[18vh] z-0 select-none text-center"
      >
        <span
          className="font-display block whitespace-nowrap text-[22vw] font-black leading-[0.85]"
          style={{
            WebkitTextStroke: "1.5px rgba(255,106,0,0.18)",
            color: "transparent",
            letterSpacing: "-0.06em",
          }}
        >
          VISHWJEET
        </span>
      </motion.div>

      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6a00] shadow-[0_0_10px_#ff6a00]" />
            Hi, I&apos;m
          </motion.div>

          <div className="font-display leading-[0.86] tracking-[-0.045em]">
            {["VISHWJEET", "KUMAR"].map((word, i) => (
              <div key={word} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.1,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.4 + i * 0.12,
                  }}
                  className="text-[clamp(56px,11vw,150px)] font-black"
                  style={{
                    background:
                      i === 1
                        ? "linear-gradient(180deg,#fff 30%,#ff9f45 100%)"
                        : "linear-gradient(180deg,#fff 60%,rgba(255,255,255,0.85))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
            className="max-w-xl text-[17px] leading-relaxed text-white/65"
          >
            Software engineer crafting reliable, high-performance systems for
            enterprise and government-grade products — where design meets
            engineering rigor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact">Start a Project</MagneticButton>
            <MagneticButton href="#projects" variant="ghost">
              View Portfolio
            </MagneticButton>
          </motion.div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,106,0,0.6), rgba(255,106,0,0.18) 45%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ x: portraitX, y: portraitY }}
            className="relative w-[min(520px,80vw)]"
          >
            <img
              src={portrait}
              alt="Vishwjeet Kumar portrait"
              width={1024}
              height={1280}
              className="relative z-10 w-full select-none object-contain"
              style={{
                filter:
                  "drop-shadow(20px 30px 60px rgba(0,0,0,0.6)) drop-shadow(0 0 60px rgba(255,106,0,0.25))",
              }}
              draggable={false}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
              className="glass-card absolute -left-6 bottom-12 z-20 w-[260px] rounded-2xl p-4 md:-left-10"
              style={{ animation: "float-slow 6s ease-in-out infinite" }}
            >
              <div className="flex items-center gap-1 text-[#ff9f45]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
                <span className="ml-2 text-[11px] uppercase tracking-widest text-white/60">
                  Trusted
                </span>
              </div>
              <div className="mt-2 font-display text-lg font-bold leading-tight">
                15+ Projects shipped across enterprise & e-commerce.
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/70">
                  Microservices
                </span>
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/70">
                  4+ Yrs
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
              className="glass-card absolute -right-2 top-10 z-20 flex items-center gap-2 rounded-full px-3 py-2 md:-right-6"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#ff6a00] to-[#ff9f45] text-black">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span className="pr-2 text-[11px] font-medium uppercase tracking-widest text-white/80">
                Available for work
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}