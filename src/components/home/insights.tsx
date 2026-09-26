import { Leaf } from "lucide-react";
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
    <section className="bg-wwd-pastel-section-alt py-16 lg:py-20" aria-labelledby="perspectives-title">
      <div className={WRAP}>
        <div className="reveal-on-scroll">
          <SectionLabel>Perspectives</SectionLabel>
          <SectionTitle id="perspectives-title">Ideas for a more resilient tomorrow.</SectionTitle>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <article key={it.title} className="reveal-on-scroll soft-card soft-card-hover group flex flex-col overflow-hidden" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <div className="aspect-[16/9] overflow-hidden"><img src={it.image} alt={it.alt} loading="lazy" width={1200} height={800} style={{ objectPosition: it.pos }} className={`h-full w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.015]`} /></div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-wwd-deep">{it.tag}</p>
                <h3 className="mt-2 text-[17px] font-bold leading-[1.3] tracking-[-0.01em] text-wwd-title">{it.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-wwd-muted">{it.text}</p>
              </div>
            </article>
          ))}
          <aside className="pastel-feature-card reveal-on-scroll flex flex-col justify-center rounded-[14px] p-7" style={{ ["--d" as string]: "210ms" }}>
            <LeafDecor className="-right-10 -top-6 h-64 w-44 text-wwd-deep" />
            <Leaf className="relative size-7 text-wwd-deep" strokeWidth={2} aria-hidden />
            <p className="relative mt-4 text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-wwd-title">Knowledge today. A fairer tomorrow.</p>
            <PillButton to="/projects" variant="primary" className="relative mt-6 self-start">See our work</PillButton>
          </aside>
        </div>
      </div>
    </section>
  );
}
