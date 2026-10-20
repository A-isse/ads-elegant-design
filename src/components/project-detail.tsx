import { Link } from "@tanstack/react-router";
import { BadgeCheck, ChevronRight, ClipboardCheck, Landmark, MapPin, Target } from "lucide-react";
import { WRAP, SectionLabel, ArrowCircle } from "@/components/home/ui";
import { projectRecords, type ProjectRecord } from "@/lib/project-content";
import { d, namedPhotos, type Photo } from "@/lib/project-images";

/** Photos uploaded directly by ADS; projects with named photos use their own. */
export const projectCardPhoto: Record<string, Photo> = {
  SERP: d(2), SPSS: namedPhotos.SPSS[0]!, SMLP: namedPhotos.SMLP[0]!, "HR-AUDIT": d(3), "SMP-II": d(7), MEPS: namedPhotos.MEPS[0]!, SPSCDFP: d(9),
};

const projectOverviewPhoto: Record<string, Photo> = {
  SERP: d(5), SPSS: namedPhotos.SPSS[1]!, SMLP: namedPhotos.SMLP[1]!, "HR-AUDIT": d(10), "SMP-II": d(4), MEPS: namedPhotos.MEPS[1]!, SPSCDFP: d(3),
};

const projectGallery: Record<string, Photo[]> = {
  SERP: [d(9), d(3), d(10)],
  SPSS: [namedPhotos.SPSS[2]!, namedPhotos.SPSS[3]!, namedPhotos.SPSS[4]!],
  SMLP: [d(7), d(5), d(3)],
  "HR-AUDIT": [d(5), d(9), d(2)],
  "SMP-II": [d(8), d(1), d(3)],
  MEPS: [d(4), d(6), d(10)],
  SPSCDFP: [d(2), d(5), d(6)],
};

export function ProjectDetail({ p }: { p: ProjectRecord }) {
  const hero = projectCardPhoto[p.code]!;
  const overview = projectOverviewPhoto[p.code]!;
  const strip = projectGallery[p.code]!;
  const related = projectRecords.filter((r) => r.slug !== p.slug).slice(0, 3);
  const facts = [
    { icon: MapPin, label: "Location", value: "East Africa" },
    { icon: Landmark, label: p.code === "SPSCDFP" ? "Partner" : "Funding", value: p.funding },
    { icon: ClipboardCheck, label: "Service", value: p.service ?? "Third-Party Monitoring & Independent Verification" },
  ];
  return (
    <>
      <section data-header-theme="dark" className="relative isolate min-h-[480px] overflow-hidden bg-hero-dark sm:min-h-[520px]">
        <img src={hero.src} alt={hero.alt} className="absolute inset-0 -z-10 h-full w-full object-cover" width={1400} height={900} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-hero-dark/95 via-hero-dark/70 to-hero-dark/15" />
        <div className={`${WRAP} pb-14 pt-[120px] text-hero-white lg:pt-[140px]`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-hero-white/75">
            <Link to="/" className="hover:text-hero-white">Home</Link><ChevronRight className="size-3.5" />
            <Link to="/projects" className="hover:text-hero-white">Projects</Link><ChevronRight className="size-3.5" />
            <span className="text-hero-white">{p.code}</span>
          </nav>
          <p className="mt-8 text-[12px] font-bold uppercase tracking-[0.22em] text-hero-white/80">Third-Party Monitoring · {p.code}</p>
          <h1 className="mt-4 max-w-[760px] text-[clamp(36px,4.4vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em]">{p.title}</h1>
          <p className="mt-5 max-w-[620px] text-[16.5px] leading-[1.65] text-hero-white/85">{p.intro[0]}</p>
        </div>
      </section>

      <section className="bg-wwd-bg pt-10">
        <div className={WRAP}>
          <div className="grid gap-6 rounded-[18px] bg-wwd-pastel-section p-6 sm:grid-cols-3 sm:p-8">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <Icon className="mt-0.5 size-6 shrink-0 text-wwd-deep" strokeWidth={1.7} />
                <div><p className="text-[12.5px] font-semibold text-wwd-deep">{label}</p><p className="mt-1 text-[14.5px] font-semibold leading-snug text-wwd-title">{value}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-wwd-bg py-14 lg:py-20">
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-2`}>
          <div className="reveal-on-scroll">
            <SectionLabel>Project overview</SectionLabel>
            <h2 className="mt-3 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.028em] text-wwd-title">Independent evidence in complex environments.</h2>
            {[...p.intro.slice(1), ...p.overview].map((t) => <p key={t} className="mt-4 text-[15.5px] leading-[1.7] text-wwd-muted">{t}</p>)}
          </div>
          <img src={overview.src} alt={overview.alt} loading="lazy" className="h-[320px] w-full rounded-[20px] object-cover lg:h-[440px]" width={1600} height={1067} />
        </div>
      </section>

      <section className="bg-wwd-bg pb-14 lg:pb-20">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div className="flex gap-4">
            <BadgeCheck className="mt-1 size-7 shrink-0 text-wwd-deep" strokeWidth={1.6} />
            <div>
              <SectionLabel>What ADS brings</SectionLabel>
              <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.028em] text-wwd-title">What ADS brings to assignments like this.</h2>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {p.brings.map((b, i) => (
              <li key={b} className="flex items-center gap-4 rounded-[14px] border border-wwd-deep/10 bg-wwd-card p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-wwd-pastel-section text-[14px] font-bold text-wwd-deep">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] font-semibold text-wwd-title">{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-wwd-bg pb-14 lg:pb-20">
        <div className={`${WRAP} grid gap-4 sm:grid-cols-3`}>
          {strip.map((s) => <img key={s.alt} src={s.src} alt={s.alt} loading="lazy" className="h-[220px] w-full rounded-[16px] object-cover" />)}
        </div>
      </section>

      <section className="bg-wwd-bg pb-14 lg:pb-20">
        <div className={WRAP}>
          <div className="reveal-on-scroll grid gap-6 rounded-[20px] bg-wwd-pastel-section p-8 sm:p-10 lg:grid-cols-2">
            <div className="flex gap-4">
              <Target className="mt-1 size-7 shrink-0 text-wwd-deep" strokeWidth={1.6} />
              <div>
                <SectionLabel>Why this work matters</SectionLabel>
                <h2 className="mt-3 text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.1] tracking-[-0.028em] text-wwd-title">Reliable information from the field.</h2>
              </div>
            </div>
            <div>{p.matters.map((t) => <p key={t} className="mb-3 text-[15.5px] leading-[1.7] text-wwd-muted">{t}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="bg-wwd-bg pb-14 lg:pb-20">
        <div className={WRAP}>
          <div data-header-theme="dark" className="reveal-on-scroll relative overflow-hidden rounded-[22px] bg-wwd-deep p-8 text-hero-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <svg aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 size-[300px] text-hero-white/[0.06]" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            <div className="relative max-w-[620px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-wwd-pastel-card">Planning something similar?</p>
              <h2 className="mt-3 text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.1] tracking-[-0.028em]">Discuss a similar monitoring assignment.</h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-hero-white/78">Tell us about your programme and we’ll explore how ADS can bring the same independent field evidence to your work.</p>
            </div>
            <Link to="/contact" search={{ type: "Monitoring & verification", project: `${p.title} (${p.code})` }} className="group relative mt-7 inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-hero-white px-7 text-[15px] font-semibold text-wwd-deep transition-transform duration-200 hover:-translate-y-0.5 lg:mt-0">
              Start the conversation <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-wwd-bg pb-20 lg:pb-24">
        <div className={WRAP}>
          <SectionLabel>Related projects</SectionLabel>
          <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-extrabold tracking-[-0.028em] text-wwd-title">You might also be interested in</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => {
              const img = projectCardPhoto[r.code]!;
              return (
                <Link key={r.slug} to="/projects/$slug" params={{ slug: r.slug }} className="soft-card group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                  <div className="overflow-hidden"><img src={img.src} alt={img.alt} loading="lazy" className="h-[190px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
                  <div className="flex flex-1 items-end justify-between gap-4 p-6">
                    <div><p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-wwd-deep">{r.label}</p><p className="mt-2 text-[16px] font-bold leading-snug text-wwd-title">{r.title}</p></div>
                    <ArrowCircle />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
