import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ProjectsPageContent } from "@/components/projects-page";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects with Practical Impact — ADSSOMALIA" },
      { name: "description", content: "Selected ADS projects including SMLP, SERP, MEPS and SPSCDFP: independent monitoring and capacity work with partners across Somalia." },
      { property: "og:title", content: "Projects with Practical Impact — ADSSOMALIA" },
      { property: "og:description", content: "Selected ADS monitoring, evaluation and capacity assignments with USAID, the World Bank and government partners in Somalia." },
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
