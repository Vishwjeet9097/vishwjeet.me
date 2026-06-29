import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Reveal, SectionLabel } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Github, Linkedin, Mail, Twitter, MapPin, Check, Phone } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(100),
  email: z.string().trim().email("That email doesn't look right").max(255),
  budget: z.string().trim().max(50).optional(),
  message: z.string().trim().min(10, "Tell me a little more").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/vishwjeet9097" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/vishwjeet-kumar-5848711b9/" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Mail, label: "Email", href: "mailto:info.vishwjeetkumar@gmail.com" },
];

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const flat: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!flat[k]) flat[k] = issue.message;
      }
      setErrors(flat);
      return;
    }
    setErrors({});
    setSent(true);
    (e.currentTarget as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-[90%] py-32 md:py-44">
      <SectionLabel>06 — Contact</SectionLabel>

      <div className="grid gap-14 lg:grid-cols-12">
        {/* Left intro */}
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-[64px]">
              Let's build
              <br />
              <span className="text-gradient-accent">something quiet</span>
              <br /> and lasting.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-white/65">
              Have a product idea, a stuck codebase, or a system that needs a
              steady pair of hands? Tell me about it. I read every message
              and reply within two working days.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center gap-3 text-sm text-white/70">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5">
                <Mail className="h-4 w-4 text-[#ED7A36]" />
              </span>
              <a href="mailto:info.vishwjeetkumar@gmail.com" className="hover:text-white">
                info.vishwjeetkumar@gmail.com
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-3 flex items-center gap-3 text-sm text-white/70">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5">
                <MapPin className="h-4 w-4 text-[#ED7A36]" />
              </span>
              India · Remote-first · Open worldwide
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-3 flex items-center gap-3 text-sm text-white/70">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5">
                <Phone className="h-4 w-4 text-[#ED7A36]" />
              </span>
              +91 9097490427
            </div>
          </Reveal>

          {/* Floating socials */}
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                  className="group grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 backdrop-blur-md transition-colors hover:border-[#DD4D06]/60 hover:text-white"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 backdrop-blur-xl md:p-10">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(221,77,6,0.3), transparent 65%)" }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(237,122,54,0.18), transparent 70%)" }}
              />

              <form noValidate onSubmit={onSubmit} className="relative grid gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Your name" name="name" placeholder="Ada Lovelace" error={errors.name} />
                  <Field label="Email" name="email" type="email" placeholder="ada@example.com" error={errors.email} />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    Budget (optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["< $5k", "$5k – $15k", "$15k – $40k", "$40k+"].map((b) => (
                      <label key={b} className="cursor-pointer">
                        <input type="radio" name="budget" value={b} className="peer sr-only" />
                        <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12px] font-medium text-white/70 transition-all hover:border-white/25 peer-checked:border-[#DD4D06]/70 peer-checked:bg-[#DD4D06]/15 peer-checked:text-white">
                          {b}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <Field
                  as="textarea"
                  label="Tell me about the project"
                  name="message"
                  placeholder="What are you building, what's stuck, what does success look like…"
                  error={errors.message}
                />

                <div className="mt-2 flex items-center justify-between gap-4">
                  <p className="text-[11px] text-white/45" aria-live="polite">
                    {sent ? (
                      <span className="inline-flex items-center gap-1.5 text-[#ED7A36] whitespace-nowrap">
                        <Check className="h-3.5 w-3.5" /> Sent — I'll reply within 48h.
                      </span>
                    ) : (
                      <>Encrypted in transit. Never shared.</>
                    )}
                  </p>
                  <button type="submit" className="contents">
                    <MagneticButton>Send message</MagneticButton>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
  as = "input",
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  as?: "input" | "textarea";
}) {
  const base =
    "w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition-all focus:bg-white/[0.05] focus:ring-2 focus:ring-[#DD4D06]/40";
  const border = error ? "border-red-400/60" : "border-white/10 focus:border-[#DD4D06]/60";
  const errId = `${name}-err`;
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          maxLength={1000}
          className={`${base} ${border} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          maxLength={255}
          className={`${base} ${border}`}
        />
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-[11px] text-red-300/90">
          {error}
        </p>
      )}
    </div>
  );
}