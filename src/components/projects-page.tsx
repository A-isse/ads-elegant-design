import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { WRAP, EASE, SectionLabel, ArrowCircle } from "@/components/home/ui";
import { projects } from "@/lib/site-data";
import workFeatured from "@/assets/work-featured.jpg";
import workTown from "@/assets/work-town.jpg";
import workMinistry from "@/assets/work-ministry.jpg";
import svcMonitoring from "@/assets/svc-monitoring.jpg";
import svcResearch from "@/assets/svc-research.jpg";
import svcAdvisory from "@/assets/svc-advisory.jpg";
import fieldResearch from "@/assets/ads-field-research.jpg";

type Category = "Monitoring" | "Research & Evaluation" | "Advisory";

const extras: { category: Category; location: string; image: string }[] = [
  { category: "Monitoring", location: "Somalia", image: workFeatured },
  { category: "Advisory", location: "Somalia", image: workMinistry },
  { category: "Research & Evaluation", location: "Somalia", image: svcResearch },
  { category: "Monitoring", location: "Somalia", image: svcMonitoring },
  { category: "Advisory", location: "Somalia", image: svcAdvisory },
  { category: "Research & Evaluation", location: "Somalia", image: workTown },
];

const items = projects.map((p, i) => ({ ...p, ...(extras[i] as { category: Category; location: string; image: string }) }));
type Item = (typeof items)[number];

const filters = ["All", "Monitoring", "Research & Evaluation", "Advisory"] as const;

function ProjectsHero() {
  return (
    <section className="relative overflow-hidden bg-wwd-bg pt-[104px] lg:pt-[120px]">
      <div className={`${WRAP} grid items-end gap-10 pb-14 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-14`}>
        <div>
          <SectionLabel>Our work</SectionLabel>
          <h1 className="mt-4 text-[clamp(40px,4.6vw,66px)] font-extrabold leading-[1.02] tracking-[-0.032em] text-wwd-title">
            Projects that turn
            <br />
            evidence into action.
          </h1>
          <p className="mt-5 max-w-[520px] text-[16.5px] leading-[1.65] text-wwd-muted">
            Independent monitoring, research and advisory assignments delivered with government institutions and
            international partners across Somalia and the wider Horn of Africa.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-[22px]">
          <img src={fieldResearch} alt="ADS field researchers working with a community group" className="h-[260px] w-full object-cover lg:h-[340px]" loading="eager" />
        </div>
      </div>
    </section>
  );
}

function FeaturedProject() {
  const p = items[0] as Item;
  const m = p;
  return (
    <section className="bg-wwd-bg pb-16 lg:pb-20">
      <div className={WRAP}>
        <div className="reveal-on-scroll group relative overflow-hidden rounded-[22px]">
          <img src={m.image} alt={p.title} className={`h-[420px] w-full object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.02] lg:h-[540px]`} loading="lazy" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,25,20,.1)_0%,rgba(4,25,20,.25)_45%,rgba(4,25,20,.82)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-hero-white sm:p-10">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-hero-white/80">Featured project</p>
            <h2 className="mt-3 max-w-[760px] text-[clamp(26px,2.8vw,40px)] font-extrabold leading-[1.1] tracking-[-0.025em]">{p.title}</h2>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.6] text-hero-white/80">{p.focus}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 text-[12.5px] font-semibold">
              <span className="rounded-full border border-hero-white/40 px-3.5 py-1.5">{p.code}</span>
              <span className="rounded-full border border-hero-white/40 px-3.5 py-1.5">{p.funder}</span>
              <span className="rounded-full border border-hero-white/40 px-3.5 py-1.5">{m.category}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hero-white/40 px-3.5 py-1.5"><MapPin className="size-3.5" /> {m.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, index }: { p: Item; index: number }) {
  const m = p;
  return (
    <article className="reveal-on-scroll soft-card soft-card-hover group flex flex-col overflow-hidden" style={{ ["--d" as string]: `${index * 70}ms` }}>
      <div className="overflow-hidden">
        <img src={m.image} alt={p.title} className={`h-[210px] w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.03]`} loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-wwd-deep">{m.category} · {m.location}</p>
        <h3 className="mt-3 text-[19px] font-bold leading-[1.25] tracking-[-0.02em] text-wwd-title">{p.title}</h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-wwd-muted">{p.focus}</p>
        <div className="mt-5 flex items-center justify-between pt-1">
          <span className="text-[13px] font-semibold text-wwd-muted">{p.funder}</span>
          <ArrowCircle />
        </div>
      </div>
    </article>
  );
}

function ProjectGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = useMemo(() => (active === "All" ? items : items.filter((p) => p.category === active)), [active]);
  return (
    <section className="bg-wwd-bg3 py-16 lg:py-20">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.028em] text-wwd-title">Selected assignments.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={`h-10 rounded-full px-4 text-[13.5px] font-semibold transition-colors duration-200 ${active === f ? "bg-wwd-deep text-hero-white" : "bg-wwd-pale text-wwd-deep hover:bg-[#e3ebdd]"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <ProjectCard key={p.code} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectsCta() {
  return (
    <section data-header-theme="dark" className="bg-wwd-deep py-16 text-hero-white lg:py-20">
      <div className={`${WRAP} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h2 className="max-w-[620px] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em]">Planning an assignment in the Horn of Africa?</h2>
          <p className="mt-3 max-w-[560px] text-[16px] leading-[1.6] text-hero-white/75">Tell us what you need to verify, understand or improve — we will outline a practical way forward.</p>
        </div>
        <Link to="/contact" className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-hero-white px-6 text-[14.5px] font-bold text-wwd-deep transition-transform duration-200 hover:-translate-y-0.5">
          Start a conversation <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

export function ProjectsPageContent() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProject />
      <ProjectGrid />
      <ProjectsCta />
    </>
  );
}
