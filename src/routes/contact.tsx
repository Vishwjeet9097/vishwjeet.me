import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vishwjeet Kumar" },
      { name: "description", content: "Get in touch with Vishwjeet Kumar to build something lasting." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0500] text-white pt-24 selection:bg-[#DD4D06]/30 selection:text-white">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center z-0">
        <div className="h-[40rem] w-[100%] max-w-[80rem] -translate-y-1/2 rounded-full bg-[#DD4D06]/[0.02] blur-[120px]" />
      </div>

      <div className="relative z-10 pb-20">
        <Contact />
      </div>
      
    </div>
  );
}
