import { createFileRoute } from "@tanstack/react-router";
import { AboutPageContent } from "@/components/about-page";

export const Route = createFileRoute("/about")({ head: () => ({ meta: [
  { title: "About ADS — Evidence, people and local knowledge" }, { name: "description", content: "Meet Alliance for Development Solutions, an independent consulting firm working across Somalia, Kenya and Ethiopia." },
  { property: "og:title", content: "About ADS — Evidence, people and local knowledge" }, { property: "og:description", content: "Independent, evidence-led consulting grounded in East African contexts." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
] }), component: AboutPage });

function AboutPage() { return <main className="page-enter overflow-hidden pt-[72px] lg:pt-[84px]"><AboutPageContent /></main>; }