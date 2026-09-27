import { ArrowRight, BarChart3, Handshake, MapPin, Target } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getProjectByCode } from "@/lib/project-content";
import { WRAP, EASE, SectionLabel, PillButton, ArrowCircle } from "@/components/home/ui";
import { projects } from "@/lib/site-data";
import imgMeeting from "@/assets/proj-meeting.jpg";
import imgCity from "@/assets/proj-city.jpg";
import imgField from "@/assets/proj-field.jpg";
import imgClass from "@/assets/proj-classroom.jpg";
import imgWorkshop from "@/assets/proj-workshop.jpg";
import imgMinistry from "@/assets/work-ministry.jpg";
import ctaImg from "@/assets/cta-partnership.jpg";
import somaliaAerial from "@/assets/somalia-aerial-user.jpg.asset.json";

const filters = ["All", "USAID-funded", "World Bank", "Monitoring", "Capacity Building"] as const;
type Filter = (typeof filters)[number];

const meta: Record<string, { image: string; tags: Filter[] }> = {
  SMLP: { image: imgField, tags: ["USAID-funded", "Monitoring"] },
  SERP: { image: imgMinistry, tags: ["World Bank", "Monitoring"] },
  MEPS: { image: imgClass, tags: ["USAID-funded", "Monitoring"] },
  "SMP-II": { image: imgMeeting, tags: ["USAID-funded", "Monitoring"] },
  SPSCDFP: { image: imgWorkshop, tags: ["Monitoring", "Capacity Building"] },
  SPSS: { image: imgCity, tags: ["USAID-funded", "Monitoring"] },
};

const items = projects.map((p) => { const r = getProjectByCode(p.code)!; return { ...p, ...meta[p.code]!, slug: r.slug, card: r.card, label: r.label }; });
type Item = (typeof items)[number];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ProjectsHero() {
  const tile = "h-full min-h-0 w-full rounded-[16px] object-cover";
  return (
    <section className="bg-wwd-bg pt-[104px] lg:pt-[116px]">
      <div className={`${WRAP} grid items-center gap-10 pb-12 pt-6 lg:grid-cols-[0.9fr_1.1fr] lg:pb-16`}>
        <div>
          <SectionLabel>Our work</SectionLabel>
          <h1 className="mt-4 text-[clamp(40px,4.6vw,64px)] font-extrabold leading-[1.02] tracking-[-0.032em] text-wwd-deep">Projects with practical impact.</h1>
          <p className="mt-5 max-w-[500px] text-[16.5px] leading-[1.65] text-wwd-muted">
            We work with governments, donors and local organisations across Somalia and East Africa to strengthen institutions, improve services and support more resilient communities.
          </p>
          <button type="button" onClick={() => scrollTo("portfolio")} className="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-wwd-deep px-6 text-[14.5px] font-bold text-hero-white transition-colors hover:bg-wwd-green-dark">
            Explore projects <ArrowRight className={`size-4 transition-transform ${EASE} group-hover:translate-x-1`} />
          </button>
        </div>
        <div className="grid h-[360px] grid-cols-[1.15fr_1fr] grid-rows-[minmax(0,1.1fr)_minmax(0,1fr)] gap-3 sm:h-[440px]">
           <img src={imgMeeting} alt="Participants at a workshop in Mogadishu" className={tile} width={1024} height={768} />
           <img src={somaliaAerial.url} alt="Aerial view of Mogadishu at golden hour" className={`${tile} object-[50%_60%]`} width={1408} height={912} />
           <img src={imgField} alt="Community members at a market in Kismayo" className={tile} width={1024} height={768} />
           <img src={imgClass} alt="Teacher training participants in Somalia" className={tile} width={1024} height={768} />
        </div>
      </div>
    </section>
  );
}

function FeaturedProject() {
  const p = items[0] as Item;
  return (
    <section className="bg-wwd-bg pb-16 lg:pb-20">
      <div className={WRAP}>
        <div className="reveal-on-scroll grid overflow-hidden rounded-[22px] shadow-[0_18px_40px_-20px_rgb(0_60_45/0.35)] lg:grid-cols-[1.1fr_1fr]">
          <img src={imgCity} alt="Mogadishu cityscape" className="h-[280px] w-full object-cover lg:h-full lg:min-h-[400px]" loading="lazy" width={1408} height={912} />
          <div className="bg-wwd-deep p-8 text-hero-white sm:p-12">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.24em] text-hero-white/75">Featured project</p>
            <h2 className="mt-4 text-[clamp(38px,3.6vw,52px)] font-extrabold leading-none tracking-[-0.03em]">{p.code}</h2>
            <p className="mt-3 text-[20px] font-semibold leading-[1.3]">{p.title}</p>
            <p className="mt-5 max-w-[460px] text-[16px] leading-[1.65] text-hero-white/80">{p.card}</p>
            <Link to="/projects/$slug" params={{ slug: p.slug }} className="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full border border-hero-white/70 px-6 text-[14.5px] font-bold transition-colors hover:bg-hero-white hover:text-wwd-deep">
              Learn more <ArrowRight className={`size-4 transition-transform ${EASE} group-hover:translate-x-1`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, index }: { p: Item; index: number }) {
  return (
    <Link to="/projects/$slug" params={{ slug: p.slug }} id={`project-${p.code.toLowerCase()}`} className="soft-card group flex scroll-mt-28 flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1" style={{ ["--d" as string]: `${index * 60}ms` }}>
      <div className="overflow-hidden">
        <img src={p.image} alt={p.title} className={`h-[200px] w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.04]`} loading="lazy" width={1024} height={768} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-wwd-title">{p.code}</h3>
        <p className="mt-1 text-[15px] font-semibold leading-[1.35] text-wwd-title">{p.title}</p>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-wwd-muted">{p.card}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-wwd-deep"><MapPin className="size-3.5" />{p.label}</span>
          <ArrowCircle />
        </div>
      </div>
    </Link>
  );
}

function ProjectPortfolio() {
  const [active, setActive] = useState<Filter>("All");
  const list = useMemo(() => (active === "All" ? items : items.filter((p) => p.tags.includes(active))), [active]);
  return (
    <section id="portfolio" className="scroll-mt-24 bg-wwd-bg pb-16 lg:pb-24">
      <div className={WRAP}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Our portfolio</SectionLabel>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,46px)] font-extrabold leading-[1.06] tracking-[-0.028em] text-wwd-title">Selected projects</h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.6] text-wwd-muted">A selection of our monitoring, evaluation and capacity assignments with international and government partners in Somalia.</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" onClick={() => setActive(f)} aria-pressed={active === f}
              className={`h-10 rounded-full border px-4 text-[13.5px] font-semibold transition-colors duration-200 ${active === f ? "border-wwd-deep bg-wwd-deep text-hero-white" : "border-wwd-deep/15 bg-hero-white text-wwd-title hover:border-wwd-deep/40"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <ProjectCard key={p.code} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

const approach = [
  { icon: BarChart3, title: "Evidence-based", text: "Structured verification and disciplined methods behind every finding." },
  { icon: Handshake, title: "Collaborative", text: "We work alongside government institutions and development partners." },
  { icon: MapPin, title: "Locally grounded", text: "Field offices and networks reach hard-to-access locations safely." },
  { icon: Target, title: "Focused on delivery", text: "Clear recommendations that move teams from evidence to results." },
];

function ProjectApproach() {
  return (
    <section className="bg-wwd-pastel-section py-16 lg:py-20">
      <div className={WRAP}>
        <div className="max-w-[620px]">
          <SectionLabel>How we work</SectionLabel>
          <h2 className="mt-3 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.028em] text-wwd-title">Our project approach</h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-wwd-muted">Every assignment follows the same principles, from first site visit to final report.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map(({ icon: Icon, title, text }) => (
            <div key={title} className="reveal-on-scroll rounded-[18px] border border-wwd-deep/10 bg-hero-white/70 p-6">
              <span className="grid size-12 place-items-center rounded-full bg-wwd-deep text-hero-white"><Icon className="size-5" strokeWidth={1.8} /></span>
              <h3 className="mt-5 text-[18px] font-bold text-wwd-title">{title}</h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-wwd-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsCta() {
  return (
    <section className="relative overflow-hidden bg-wwd-bg">
      <div className="cta-fade absolute inset-y-0 right-0 hidden w-[65%] md:block" aria-hidden>
        <img src={ctaImg} alt="" loading="lazy" className="h-full w-full object-cover object-[60%_30%]" />
      </div>
      <div className={`${WRAP} relative py-16 md:min-h-[380px] md:py-24`}>
        <div className="reveal-on-scroll max-w-[480px]">
          <SectionLabel>Get involved</SectionLabel>
          <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-wwd-title">Let’s build stronger institutions together.</h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-wwd-muted">Tell us what you need to verify, understand or improve.</p>
          <PillButton to="/contact" className="mt-7">Get in touch</PillButton>
        </div>
      </div>
    </section>
  );
}

export function ProjectsPageContent() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProject />
      <ProjectPortfolio />
      <ProjectApproach />
      <ProjectsCta />
    </>
  );
}
