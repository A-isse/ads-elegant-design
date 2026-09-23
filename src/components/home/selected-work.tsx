import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import featuredImg from "@/assets/work-featured.jpg";
import ministryImg from "@/assets/work-ministry.jpg";
import researchImg from "@/assets/ads-field-research.jpg";
import townImg from "@/assets/work-town.jpg";
import { projects } from "@/lib/site-data";
import { WRAP, EASE, SectionLabel, SectionTitle, PillButton, ArrowCircle, LeafDecor } from "./ui";

const featured = projects[0]!;
const cards = [
  { p: projects[1]!, label: "Public institutions", image: ministryImg, alt: "Officials and consultants reviewing documents in a ministry office" },
  { p: projects[2]!, label: "Monitoring & evaluation", image: researchImg, alt: "Field researcher interviewing a community member" },
  { p: projects[4]!, label: "Capacity development", image: townImg, alt: "Aerial view of an East African town at golden hour" },
];

export function SelectedWorkSection() {
  return (
    <section className="bg-wwd-bg py-16 lg:py-20" aria-labelledby="selected-work-title">
      <div className={WRAP}>
        <div className="reveal-on-scroll flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <SectionLabel>Selected work</SectionLabel>
            <SectionTitle id="selected-work-title">Evidence in practice.</SectionTitle>
            <p className="mt-4 text-[16px] leading-[1.6] text-wwd-muted">How our monitoring, research and advisory work supports programmes across Somalia and the Horn of Africa.</p>
          </div>
          <PillButton to="/insights" variant="soft">View all work</PillButton>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
          <Link to="/insights" className="reveal-on-scroll group relative block min-h-[360px] overflow-hidden rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wwd-green lg:min-h-[420px]">
            <img src={featuredImg} alt="ADS consultant in conversation with an elder overlooking a town" loading="lazy" width={1600} height={912} className={`absolute inset-0 h-full w-full object-cover object-[50%_35%] transition-transform duration-500 ${EASE} group-hover:scale-[1.015]`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div className="max-w-[460px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-hero-white/85">Featured work · {featured.code}</p>
                <h3 className="mt-2 text-[clamp(22px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] text-hero-white">{featured.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-hero-white/85">{featured.focus} {featured.funder}.</p>
              </div>
              <ArrowCircle light />
            </div>
          </Link>

          <aside className="reveal-on-scroll relative overflow-hidden rounded-[18px] bg-wwd-deep p-7 text-hero-white shadow-soft" style={{ ["--d" as string]: "80ms" }}>
            <LeafDecor className="-right-12 -top-6 h-72 w-48 text-hero-white" />
            <Leaf className="size-7 text-hero-white" strokeWidth={2} aria-hidden />
            <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-hero-white/80">Real-World Impact</p>
            <p className="relative mt-3 text-[28px] font-extrabold leading-[1.1] tracking-[-0.025em] text-hero-white">From Evidence<br />to Brighter<br />Futures.</p>
            <p className="relative mt-4 text-[14.5px] font-medium leading-[1.55] text-hero-white/80">Our work turns field evidence into practical recommendations that help programmes and institutions deliver.</p>
            <PillButton to="/about" variant="inverse" className="relative mt-6">Explore Our Approach</PillButton>
          </aside>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <Link key={c.p.code} to="/insights" className="reveal-on-scroll soft-card soft-card-hover group overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wwd-green" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <div className="aspect-[16/8] overflow-hidden"><img src={c.image} alt={c.alt} loading="lazy" width={1200} height={800} className={`h-full w-full object-cover transition-transform duration-500 ${EASE} group-hover:scale-[1.015]`} /></div>
              <div className="flex items-center gap-3 p-5">
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-wwd-deep">{c.label} · {c.p.code}</p>
                  <h3 className="mt-1.5 text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-wwd-title">{c.p.title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.45] text-wwd-muted">{c.p.funder}</p>
                </div>
                <ArrowCircle />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
