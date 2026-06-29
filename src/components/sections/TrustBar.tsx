import { Marquee } from "@/components/ui/Marquee";
import { Sparkles } from "lucide-react";

const items = [
  "4+ Years Experience",
  "15+ Projects",
  "Microservices Architecture",
  "React",
  "Next.js",
  "Angular",
  "TypeScript",
  "Tailwind",
  "Laravel",
  "PHP",
  "Node.js",
  "MySQL",
  "Docker",
  "AWS S3",
  "REST APIs",
  "CI / CD",
  "Agile",
];

export function TrustBar() {
  return (
    <section className="relative z-10 border-y border-white/5 bg-white/[0.015] py-8 backdrop-blur-sm">
      <Marquee speed={50}>
        {items.map((it, i) => (
          <span
            key={i}
            className="flex items-center gap-6 font-display text-[15px] font-medium uppercase tracking-[0.18em] text-white/55"
          >
            <span>{it}</span>
            <Sparkles className="h-3.5 w-3.5 text-[#ff6a00]" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}