import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ProjectsPageContent } from "@/components/projects-page";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — ADS work across the Horn of Africa" },
      { name: "description", content: "Monitoring, research, evaluation and advisory assignments delivered by ADS with governments and international partners across Somalia." },
      { property: "og:title", content: "Projects — ADS work across the Horn of Africa" },
      { property: "og:description", content: "Real ADS assignments: independent monitoring, research, evaluation and advisory work across Somalia and East Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal-on-scroll").forEach((el) => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove("js-reveal"); };
  }, []);
  return <main className="page-enter overflow-hidden"><ProjectsPageContent /></main>;
}
