import { Link } from "@tanstack/react-router";
import { ClipboardCheck, Search, BriefcaseBusiness, ShieldCheck, Users, Leaf, Globe } from "lucide-react";
import monitoringImg from "@/assets/svc-monitoring.jpg";
import researchImg from "@/assets/svc-research.jpg";
import advisoryImg from "@/assets/svc-advisory.jpg";
import { WRAP, EASE, SectionLabel, SectionTitle, PillButton, ArrowCircle, LeafDecor } from "@/components/home/ui";

const cards = [
  { title: "Third-Party Monitoring", text: "Independent verification that makes delivery accountable.", image: monitoringImg, position: "35% 30%", icon: ClipboardCheck, alt: "ADS field monitor reviewing data on a tablet above a green valley" },
  { title: "Research & Evaluation", text: "Rigorous evidence for clearer decisions.", image: researchImg, position: "50% 40%", icon: Search, alt: "Enumerator completing a household survey with community members" },
  { title: "Business & Advisory", text: "Practical solutions that turn findings into action.", image: advisoryImg, position: "65% 30%", icon: BriefcaseBusiness, alt: "Community leader in an advisory conversation with an ADS consultant" },
];

const stats = [["500+", "Projects delivered"], ["13+", "Years of experience"], ["3", "Countries"]];

const values = [
  { icon: ShieldCheck, title: "Independent evidence", text: "Trusted, impartial and people-focused." },
  { icon: Users, title: "People centred", text: "Solutions shaped with communities." },
  { icon: Leaf, title: "Real-world impact", text: "From insight to meaningful change." },
  { icon: Globe, title: "Inclusive futures", text: "Fairer, more resilient societies." },
];

export function WhatWeDoSection() {
  return (
    <section className="bg-wwd-bg py-16 lg:py-20" aria-labelledby="what-we-do-title">
      <div className={`${WRAP} grid gap-5 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px]`}>
        <div className="min-w-0">
          <div className="reveal-on-scroll flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[560px]">
              <SectionLabel>What we do</SectionLabel>
              <SectionTitle id="what-we-do-title">Clarity in complex<br />environments.</SectionTitle>
              <p className="mt-4 text-[16px] leading-[1.6] text-wwd-muted">Independent monitoring, research and advisory services that help institutions and communities navigate complex challenges.</p>
            </div>
            <PillButton to="/services" variant="soft">Explore all services</PillButton>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {cards.map((c, i) => (
              <Link key={c.title} to="/services" className="reveal-on-scroll soft-card soft-card-hover group overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wwd-green" style={{ ["--d" as string]: `${i * 70}ms` }}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={c.image} alt={c.alt} loading="lazy" width={1024} height={1024} style={{ objectPosition: c.position }} className={`h-full w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.015]`} />
                </div>
                <div className="flex items-center gap-3 p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-wwd-deep text-hero-white"><c.icon className="size-[18px]" /></span>
                  <span className="min-w-0 flex-1">
                    <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-wwd-title">{c.title}</h3>
                    <p className="mt-0.5 text-[13px] font-medium leading-[1.4] text-wwd-muted">{c.text}</p>
                  </span>
                  <ArrowCircle />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <aside className="reveal-on-scroll relative overflow-hidden rounded-[18px] bg-wwd-deep p-7 text-hero-white shadow-soft" style={{ ["--d" as string]: "120ms" }}>
          <LeafDecor className="-right-10 -top-4 h-72 w-48 text-hero-white" />
          <Leaf className="size-8 text-hero-white" strokeWidth={2} aria-hidden />
          <p className="relative mt-5 text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-hero-white">Better Evidence for a More Inclusive Tomorrow.</p>
          <span className="mt-6 block h-px w-10 bg-hero-white/60" aria-hidden />
          <dl className="mt-3 grid gap-0 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map(([v, l]) => (
              <div key={l} className="flex items-center gap-4 border-b border-hero-white/20 py-4 last:border-0">
                <dt className="w-[92px] text-[40px] font-extrabold leading-none tracking-[-0.04em] text-hero-white">{v}</dt>
                <dd className="text-[13.5px] font-semibold text-hero-white/85">{l}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <ul className="reveal-on-scroll soft-card grid gap-y-5 sm:grid-cols-2 p-5 lg:col-span-2 lg:grid-cols-4 lg:p-6">
          {values.map((v, i) => (
            <li key={v.title} className={`flex items-center gap-3 px-2 lg:px-5 ${i > 0 ? "lg:border-l lg:border-wwd-title/10" : ""}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-wwd-pale text-wwd-deep"><v.icon className="size-5" strokeWidth={1.6} /></span>
              <span><strong className="block text-[14px] font-semibold text-wwd-title">{v.title}</strong><span className="text-[12.5px] leading-[1.4] text-wwd-muted">{v.text}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
