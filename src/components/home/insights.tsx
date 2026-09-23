import { Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";
import monitoringImg from "@/assets/svc-monitoring.jpg";
import ctaImg from "@/assets/cta-partnership.jpg";
import townImg from "@/assets/work-town.jpg";
import { WRAP, EASE, SectionLabel, SectionTitle, PillButton, LeafDecor } from "./ui";

const items = [
  { tag: "Monitoring", title: "Making delivery visible in hard-to-reach areas", text: "How independent field verification strengthens accountability.", image: monitoringImg, pos: "35% 30%", alt: "Field monitor reviewing data on a tablet" },
  { tag: "Research", title: "Listening to local voices", text: "Why community perspectives shape stronger findings.", image: ctaImg, pos: "70% 30%", alt: "Woman in a green hijab speaking with a consultant" },
  { tag: "Advisory", title: "From findings to practical roadmaps", text: "Turning evidence into decisions institutions can act on.", image: townImg, pos: "50% 50%", alt: "Aerial view of an East African town" },
];

export function InsightsSection() {
  return (
    <section className="bg-wwd-bg2 py-16 lg:py-20" aria-labelledby="insights-title">
      <div className={WRAP}>
        <div className="reveal-on-scroll flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><SectionLabel>Insights</SectionLabel><SectionTitle id="insights-title">Ideas for a more resilient tomorrow.</SectionTitle></div>
          <Link to="/insights" className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-wwd-deep">View all insights <ArrowRight className={`size-4 transition-transform duration-200 ${EASE} group-hover:translate-x-1`} /></Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Link key={it.title} to="/insights" className="reveal-on-scroll soft-card soft-card-hover group flex flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wwd-green" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <div className="aspect-[16/9] overflow-hidden"><img src={it.image} alt={it.alt} loading="lazy" width={1200} height={800} style={{ objectPosition: it.pos }} className={`h-full w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.015]`} /></div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-wwd-deep">{it.tag}</p>
                <h3 className="mt-2 text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-wwd-title">{it.title}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-wwd-muted">{it.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-wwd-deep">Read more <ArrowRight className={`size-3.5 transition-transform duration-200 ${EASE} group-hover:translate-x-1`} /></span>
              </div>
            </Link>
          ))}
          <aside className="reveal-on-scroll relative flex flex-col justify-center overflow-hidden rounded-[14px] bg-wwd-deep p-7 text-hero-white shadow-soft" style={{ ["--d" as string]: "210ms" }}>
            <LeafDecor className="-right-10 -top-6 h-64 w-44 text-hero-white" />
            <Leaf className="size-7 text-hero-white" strokeWidth={2} aria-hidden />
            <p className="relative mt-4 text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-hero-white">Knowledge Today. A Fairer Tomorrow.</p>
            <PillButton to="/insights" variant="inverse" className="relative mt-6 self-start">Explore Insights</PillButton>
          </aside>
        </div>
      </div>
    </section>
  );
}
