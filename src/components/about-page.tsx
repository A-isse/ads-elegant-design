import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Globe2, Leaf, MapPin, ShieldCheck, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutHeroImage from "@/assets/ads-about-consultancy.jpg";
import storyImage from "@/assets/ads-field-research.jpg";
import somaliaImage from "@/assets/somalia-aerial-user.jpg.asset.json";
import kenyaImage from "@/assets/kenya-landscape-user.jpg.asset.json";
import ethiopiaImage from "@/assets/ethiopia-simien.jpg.asset.json";

const values = [
  { title: "Independence", text: "Trusted, objective and people-focused.", icon: ShieldCheck },
  { title: "Local knowledge", text: "Solutions designed with communities.", icon: UsersRound },
  { title: "Practical action", text: "Turning evidence into meaningful change.", icon: Leaf },
  { title: "Inclusive futures", text: "Fairer, more resilient societies.", icon: Globe2 },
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
  return <article className="group rounded-2xl border border-wwd-deep/8 bg-wwd-card p-6 shadow-soft transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-wwd-deep/20 hover:shadow-float"><span className="grid size-14 place-items-center rounded-full bg-wwd-pale text-wwd-deep transition-colors group-hover:bg-wwd-pastel-card"><Icon className="size-7" strokeWidth={1.8} /></span><h3 className="mt-5 text-xl font-bold normal-case tracking-[-0.02em] text-wwd-title">{item.title}</h3><p className="mt-2 text-[15px] font-normal leading-6 text-wwd-muted">{item.text}</p></article>;
}

function MissionValues() {
  return (
    <section className="relative overflow-hidden bg-wwd-pastel-section py-[clamp(64px,6vw,84px)]">
      <Leaf className="pointer-events-none absolute -right-12 top-4 size-72 rotate-[-20deg] text-wwd-deep/5" strokeWidth={0.7} aria-hidden />
      <div className="container-site relative">
        <p className="eyebrow">Our mission and values</p><h2 className="mt-3 text-[clamp(38px,4vw,58px)] font-bold normal-case leading-tight tracking-[-0.025em] text-wwd-title">What guides our work.</h2>
        <p className="mt-3 max-w-4xl text-[17px] font-normal leading-7 text-wwd-muted">Our mission is to provide high-quality, independent, facts-based consultancy that strengthens decisions, performance and lasting impact.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map((item) => <ValueCard key={item.title} item={item} />)}</div>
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