import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { getProject } from "@/lib/project-content";
import { ProjectDetail, projectCardPhoto } from "@/components/project-detail";
import { WRAP } from "@/components/home/ui";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project not found — ADSSOMALIA" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.project;
    const title = `${p.title} (${p.code}) — ADSSOMALIA`;
    return {
      meta: [
        { title },
        { name: "description", content: p.card },
        { property: "og:title", content: title },
        { property: "og:description", content: p.card },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(projectCardPhoto[p.code] ? [
          { property: "og:image", content: projectCardPhoto[p.code]?.src },
          { name: "twitter:image", content: projectCardPhoto[p.code]?.src },
        ] : []),
      ],
    };
  },
  component: ProjectPage,
  errorComponent: ({ error }) => <Fallback title="Something went wrong" text={error instanceof Error ? error.message : "Unexpected error"} />,
  notFoundComponent: () => <Fallback title="Project not found" text="This project page doesn't exist or has moved." />,
});

function Fallback({ title, text }: { title: string; text: string }) {
  return (
    <main className={`${WRAP} py-40`}>
      <h1 className="text-[40px] font-extrabold text-wwd-title">{title}</h1>
      <p className="mt-3 text-wwd-muted">{text}</p>
      <Link to="/projects" className="mt-6 inline-block font-bold text-wwd-deep underline">Back to projects</Link>
    </main>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".reveal-on-scroll").forEach((el) => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove("js-reveal"); };
  }, [project.slug]);
  return <main className="page-enter overflow-hidden"><ProjectDetail p={project} /></main>;
}
