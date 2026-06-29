import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Vishwjeet Kumar" },
      { name: "description", content: "Explore featured projects and case studies by Vishwjeet Kumar." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#0a0500] text-white pt-24 selection:bg-[#DD4D06]/30 selection:text-white">
      {/* Ambient background glow similar to Resume page */}
      <div className="pointer-events-none fixed inset-0 flex justify-center z-0">
        <div className="h-[40rem] w-[100%] max-w-[80rem] -translate-y-1/2 rounded-full bg-[#DD4D06]/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10 pb-20">
        <Projects />
      </div>
      
    </div>
  );
}
