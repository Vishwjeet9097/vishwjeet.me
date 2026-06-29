import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishwjeet Kumar — Software Engineer & Full Stack Developer" },
      { name: "description", content: "Cinematic portfolio of Vishwjeet Kumar — full-stack engineer building reliable, high-performance web systems with React, Next.js, and Laravel." },
      { property: "og:title", content: "Vishwjeet Kumar — Software Engineer" },
      { property: "og:description", content: "Reliable, high-performance web systems for enterprise and government-grade products." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Experience />
      <Projects />
      <Services />
      <TechStack />
      <Contact />
    </>
  );
}
