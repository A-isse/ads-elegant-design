import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Compass, Eye, Globe2, HeartHandshake, Leaf, MapPin, Quote, ShieldCheck, Sprout, Target, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutHeroImage from "@/assets/ads-about-consultancy.jpg";
import storyImage from "@/assets/ads-field-research.jpg";
import somaliaImage from "@/assets/somalia-aerial-user.jpg.asset.json";
import kenyaImage from "@/assets/kenya-landscape-user.jpg.asset.json";
import ethiopiaImage from "@/assets/ethiopia-simien.jpg.asset.json";

const values = [
  { n: "01", title: "Independence & integrity", text: "Objective evidence, free from outside influence.", icon: ShieldCheck },
  { n: "02", title: "Local grounding", text: "Community networks that reach hard-to-access areas.", icon: UsersRound },
  { n: "03", title: "Research-based decisions", text: "Every finding backed by verified field data.", icon: BarChart3 },
  { n: "04", title: "Accountability & do no harm", text: "Ethical, conflict-sensitive and transparent work.", icon: HeartHandshake },
  { n: "05", title: "Developing capacities", text: "Sharing research skills with local institutions.", icon: Sprout },
  { n: "06", title: "Impact", text: "Clear roadmaps that improve delivery on the ground.", icon: Leaf },
] as const;

const milestones = [
  { label: "2012", text: "ADS was established as an independent professional consulting firm." },
  { label: "13+ years", text: "Local knowledge and professional standards shaped through sustained field experience." },
  { label: "Today", text: "Five connected offices support work across Somalia, Kenya and Ethiopia." },
] as const;

const countries = [
  { name: "Somalia", text: "Supporting accountable delivery and stronger public institutions.", image: somaliaImage.url, alt: "Aerial view over Mogadishu at golden hour" },
  { name: "Kenya", text: "Regional research, coordination and advisory support.", image: kenyaImage.url, alt: "Wildebeest across a green Kenyan savanna beneath hills" },
  { name: "Ethiopia", text: "Evidence and field insight for complex development contexts.", image: ethiopiaImage.url, alt: "Elevated view across the green Simien Mountains in Ethiopia" },
] as const;

function AboutHero() {
  return (
    <section data-header-theme="dark" className="relative isolate min-h-[440px] overflow-hidden bg-hero-dark sm:min-h-[500px]">
      <img src={aboutHeroImage} alt="ADS consultants reviewing field research around a table" width={1600} height={912} className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center] sm:object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-hero-dark/95 via-hero-dark/68 to-hero-dark/10" />
      <div className="container-site flex min-h-[440px] flex-col justify-center pb-16 pt-[120px] sm:min-h-[500px] sm:pb-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hero-accent reveal-on-scroll">About ADS</p>
        <h1 className="mt-4 text-[clamp(54px,8vw,108px)] font-bold leading-[0.9] tracking-[-0.025em] text-hero-white sm:mt-6">
          About <span className="text-hero-accent">ADS</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[clamp(16px,1.5vw,20px)] leading-7 text-hero-white/78">Evidence. People. A fairer, more resilient East Africa.</p>
      </div>
    </section>
  );
}

function StoryContent() {
  return (
    <div className="self-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hero-accent">Our story</p>
      <h2 className="mt-4 text-[clamp(36px,3.7vw,54px)] font-bold normal-case leading-[1.02] tracking-[-0.025em] text-hero-white">Built close to<br />the problem.</h2>
      <p className="mt-5 max-w-[340px] text-[15px] font-normal leading-[1.7] text-hero-white/78">ADS is an independent professional consulting firm established in Somalia. We work alongside public institutions, development partners and communities to turn local knowledge and reliable evidence into practical action.</p>
      <Button type="button" variant="secondary" size="lg" className="group mt-7 rounded-full bg-hero-white px-6 text-wwd-deep hover:bg-wwd-pale" onClick={() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
        Our history <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
}

function StoryImage() {
  return (
    <figure className="group relative min-h-[420px] overflow-hidden rounded-2xl border border-hero-white/20 sm:min-h-[500px]">
      <img src={storyImage} alt="ADS researchers gathering field evidence with community members" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.01]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-hero-dark/85 to-transparent" />
      <figcaption className="absolute bottom-6 left-6 text-xl font-semibold leading-tight text-hero-white">Local perspectives.<br />Lasting change.</figcaption>
    </figure>
  );
}

function JourneyTimeline() {
  return (
    <aside id="journey" className="relative overflow-hidden rounded-2xl border border-hero-white/10 bg-hero-white/8 p-6 sm:p-7">
      <Compass className="absolute -right-8 -top-8 size-36 text-hero-white/5" aria-hidden />
      <p className="relative text-[11px] font-bold uppercase tracking-[0.2em] text-hero-white">Our journey</p>
      <ol className="relative mt-7 space-y-7 before:absolute before:bottom-3 before:left-[5px] before:top-2 before:w-px before:bg-hero-white/30">
        {milestones.map((item) => <li key={item.label} className="relative pl-8"><span className="absolute left-0 top-2 size-[11px] rounded-full border-2 border-hero-white bg-hero-accent" /><strong className="block text-lg font-semibold text-hero-white">{item.label}</strong><p className="mt-1 text-[13px] font-normal leading-5 text-hero-white/70">{item.text}</p></li>)}
      </ol>
    </aside>
  );
}

function OurStory() {
  return <section data-header-theme="dark" className="bg-wwd-deep py-[clamp(64px,6vw,86px)]"><div className="container-site grid gap-8 lg:grid-cols-[0.78fr_1.18fr_0.82fr] lg:items-stretch"><StoryContent /><StoryImage /><JourneyTimeline /></div></section>;
}

function ValueCard({ item }: { item: (typeof values)[number] }) {
  const Icon = item.icon;
  return <article className="group relative flex flex-col rounded-2xl border border-wwd-deep/8 bg-wwd-card p-5 shadow-soft transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-wwd-deep/20 hover:shadow-float"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-full bg-wwd-pale text-wwd-deep transition-colors group-hover:bg-wwd-pastel-card"><Icon className="size-5" strokeWidth={1.8} /></span><span className="text-[12px] font-semibold tracking-[0.18em] text-wwd-deep/40">{item.n}</span></div><h4 className="mt-5 text-[17px] font-bold normal-case leading-snug tracking-[-0.01em] text-wwd-title">{item.title}</h4><p className="mt-1.5 text-[14px] font-normal leading-6 text-wwd-muted">{item.text}</p></article>;
}

function MissionValues() {
  return (
    <section id="mission-and-values" className="relative overflow-hidden bg-wwd-pastel-section py-[clamp(64px,6vw,90px)]">
      <Leaf className="pointer-events-none absolute -right-12 top-4 size-72 rotate-[-20deg] text-wwd-deep/5" strokeWidth={0.7} aria-hidden />
      <div className="container-site relative">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><p className="eyebrow">Mission, vision & values</p><h2 className="mt-3 text-[clamp(38px,4vw,58px)] font-bold normal-case leading-tight tracking-[-0.025em] text-wwd-title">What guides our work.</h2></div>
          <p className="max-w-sm text-[15px] font-normal leading-7 text-wwd-muted md:text-right">The purpose, ambition and principles behind every assignment ADS delivers.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <article className="relative overflow-hidden rounded-3xl border border-wwd-deep/8 bg-wwd-card p-7 shadow-soft sm:p-9 lg:col-span-7">
            <Quote className="absolute right-6 top-6 size-24 text-wwd-deep/6" strokeWidth={1} aria-hidden />
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-wwd-pale text-wwd-deep"><Target className="size-5" strokeWidth={1.8} /></span><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-wwd-deep">Our mission</p></div>
            <p className="relative mt-7 text-[clamp(22px,2.2vw,30px)] font-semibold leading-[1.3] tracking-[-0.015em] text-wwd-title">To provide high-quality, independent, facts-based consultancy to <span className="text-wwd-green">local and international partners.</span></p>
            <div className="mt-8 flex flex-wrap gap-2">{["Objectivity", "Verifiable data", "Ground access"].map((t) => <span key={t} className="rounded-full bg-wwd-pale px-3.5 py-1.5 text-[12px] font-semibold text-wwd-deep">{t}</span>)}</div>
          </article>
          <article data-header-theme="dark" className="relative overflow-hidden rounded-3xl bg-wwd-deep p-7 sm:p-9 lg:col-span-5">
            <Leaf className="absolute -bottom-10 -right-10 size-56 rotate-[-25deg] text-hero-white/8" strokeWidth={0.8} aria-hidden />
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-hero-white/12 text-hero-white"><Eye className="size-5" strokeWidth={1.8} /></span><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hero-accent">Our vision</p></div>
            <p className="relative mt-7 text-[clamp(21px,2vw,27px)] font-semibold leading-[1.35] tracking-[-0.015em] text-hero-white">A resilient, transparent East Africa where institutions and communities act on evidence to build fairer futures.</p>
            <span className="relative mt-8 block h-0.5 w-12 bg-hero-accent" />
          </article>
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-wwd-pastel-card p-7 sm:p-9 lg:col-span-4">
            <Globe2 className="absolute -right-10 -top-10 size-44 text-wwd-deep/7" strokeWidth={0.7} aria-hidden />
            <div className="relative"><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-wwd-deep">Our core values</p><p className="mt-5 text-[clamp(56px,5vw,76px)] font-bold leading-none tracking-[-0.04em] text-wwd-deep">Six</p><p className="mt-2 text-[20px] font-semibold leading-snug text-wwd-title">principles we hold ourselves to.</p></div>
            <p className="relative mt-8 border-t border-wwd-deep/15 pt-5 text-[14px] font-normal leading-6 text-wwd-muted">Established in Somalia in 2012, ADS pairs local knowledge with the standards international partners expect.</p>
          </aside>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">{values.map((item) => <ValueCard key={item.title} item={item} />)}</div>
        </div>
      </div>
    </section>
  );
}

function CountryCard({ country }: { country: (typeof countries)[number] }) {
  return (
    <Link to="/projects" className="group overflow-hidden rounded-2xl border border-wwd-deep/8 bg-wwd-card shadow-soft transition-all duration-300 ease-premium hover:-translate-y-1 hover:shadow-float focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wwd-green">
      <div className="aspect-[1.45] overflow-hidden"><img src={country.image} alt={country.alt} className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.015]" /></div>
      <div className="relative min-h-[150px] p-5 pr-16"><h3 className="text-xl font-bold normal-case tracking-[-0.02em] text-wwd-title">{country.name}</h3><p className="mt-2 text-[14px] font-normal leading-6 text-wwd-muted">{country.text}</p><span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-wwd-pale text-wwd-deep"><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span></div>
    </Link>
  );
}

function RegionalInfoCard() {
  return <aside className="relative overflow-hidden rounded-2xl border border-wwd-deep/8 bg-wwd-pastel-section p-6"><Globe2 className="absolute -right-9 top-4 size-40 text-wwd-deep/7" strokeWidth={0.7} aria-hidden /><MapPin className="size-10 text-wwd-deep" strokeWidth={1.8} /><h3 className="relative mt-14 max-w-[190px] text-xl font-bold normal-case leading-[1.2] tracking-[-0.02em] text-wwd-deep">Working across the region for stronger futures.</h3><span className="mt-5 block h-0.5 w-10 bg-wwd-green" /><p className="mt-5 text-[15px] font-normal leading-6 text-wwd-muted">Local insight.<br />Broader impact.<br />Lasting change.</p></aside>;
}

function WhereWeWork() {
  return (
    <section className="bg-wwd-bg3 py-[clamp(64px,6.5vw,90px)]">
      <div className="container-site"><div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Where we work</p><h2 className="mt-3 text-[clamp(38px,4vw,58px)] font-bold normal-case leading-tight tracking-[-0.025em] text-wwd-title">Grounded in East Africa.</h2><p className="mt-3 max-w-3xl text-[16px] font-normal leading-7 text-wwd-muted">We work across Somalia, Kenya and Ethiopia, combining regional experience with deep local knowledge to strengthen decisions and delivery.</p></div><Button asChild variant="secondary" size="lg" className="group shrink-0 rounded-full bg-wwd-pale px-6 text-wwd-deep"><Link to="/projects">Explore our work <ArrowRight className="transition-transform group-hover:translate-x-1" /></Link></Button></div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_0.82fr]">{countries.map((country) => <CountryCard key={country.name} country={country} />)}<RegionalInfoCard /></div>
      </div>
    </section>
  );
}

export function AboutPageContent() {
  return <><AboutHero /><OurStory /><MissionValues /><WhereWeWork /></>;
}