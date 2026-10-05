import { createFileRoute } from "@tanstack/react-router";
import { ContactPageContent } from "@/components/contact-page";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { type?: string; project?: string } => ({
    type: typeof s.type === "string" ? s.type.slice(0, 60) : undefined,
    project: typeof s.project === "string" ? s.project.slice(0, 120) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact — ADSSOMALIA" },
      { name: "description", content: "Contact Alliance for Development Solutions about monitoring, research, evaluation or advisory work across the Horn of Africa." },
      { property: "og:title", content: "Contact — ADSSOMALIA" },
      { property: "og:description", content: "Connect with ADS across Mogadishu, Nairobi, Garowe, Hargeisa and Kismayo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <main className="page-enter overflow-hidden"><ContactPageContent /></main>;
}
