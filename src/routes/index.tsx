import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CutoutIcon, PageTransition, SectionHeading } from "@/components/site-shell";
import { metrics, projects, services } from "@/lib/site-data";
import heroImage from "@/assets/ads-field-research.jpg";
import teamImage from "@/assets/ads-team-insights.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "ADS — Evidence that moves organizations forward" },
    { name: "description", content: "Independent monitoring, research, evaluation, and advisory services across Somalia and the Horn of Africa." },
    { property: "og:title", content: "ADS — Evidence that moves organizations forward" },
    { property: "og:description", content: "Independent monitoring, research, evaluation, and advisory services across Somalia and the Horn of Africa." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: HomePage,
});

function HomePage() {
  return <PageTransition>
    <section className="relative mx-auto min-h-[calc(100svh-6rem)] max-w-[96rem] px-3 pb-4 sm:px-5">
      <div className="relative min-h-[calc(100svh-7rem)] overflow-hidden rounded-[2rem] bg-ink">
        <img src={heroImage} alt="ADS field researcher speaking with community representatives in Mogadishu" width={1600} height={1200} className="absolute inset-0 h-full w-full object-cover object-[60%_center] opacity-75" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ink)_0%,color-mix(in_oklab,var(--ink)_84%,transparent)_40%,transparent_78%)]" />
        <div className="relative z-10 flex min-h-[calc(100svh-7rem)] max-w-7xl flex-col justify-end px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div className="max-w-3xl reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink/30 px-3 py-2 text-xs font-semibold text-ink-foreground backdrop-blur-md"><Globe2 className="size-4 text-brand-lime" /> Somalia · Kenya · Ethiopia</div>
            <h1 className="text-[clamp(3rem,8vw,7.6rem)] font-bold leading-[0.88] tracking-[-0.065em] text-ink-foreground">Evidence for<br/><span className="text-brand-lime">what’s next.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">We identify what matters, fix what’s broken, and build practical paths to stronger performance.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="brand" size="lg"><Link to="/contact">Start a conversation <ArrowRight /></Link></Button><Button asChild variant="soft" size="lg"><Link to="/services">Explore our work</Link></Button></div>
          </div>
          <div className="mt-12 grid max-w-3xl grid-cols-2 border-t border-ink-border pt-7 sm:grid-cols-4">{metrics.map((metric) => <div key={metric.label} className="border-l border-ink-border px-4 first:border-l-0 first:pl-0"><strong className="block text-2xl font-bold text-ink-foreground sm:text-3xl">{metric.value}</strong><span className="mt-1 block text-[0.65rem] leading-4 text-ink-muted">{metric.label}</span></div>)}</div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10"><SectionHeading eyebrow="What we do" title="Clarity in complex environments." text="ADS combines local knowledge, multidisciplinary expertise, established field networks, and technology-enabled systems to deliver independent, evidence-based solutions." />
      <div className="mt-14 grid gap-5 lg:grid-cols-3">{services.map((service, index) => { const Icon = service.icon; return <Link to="/services" key={service.title} className={`surface-card lift-card group p-6 sm:p-8 ${index === 1 ? "lg:translate-y-8" : ""}`}><div className="flex items-start justify-between"><CutoutIcon tone={index === 1 ? "blue" : index === 2 ? "lime" : "green"}><Icon /></CutoutIcon><span className="text-xs font-bold text-muted-foreground">{service.number}</span></div><h3 className="mt-10 text-2xl font-bold tracking-[-0.035em]">{service.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{service.short}</p><span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">View service <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>})}</div>
    </section>

    <section className="bg-surface-green"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28"><div><p className="eyebrow">Built on context</p><h2 className="section-title mt-4">Local understanding.<br/>Professional standards.</h2><p className="section-copy mt-6">Across Somalia and the wider Horn of Africa, our teams turn field evidence into decisions that strengthen delivery, reduce risk, and create lasting value.</p><Button asChild variant="brand" size="lg" className="mt-8"><Link to="/about">Why partner with ADS <ArrowRight /></Link></Button></div><div className="relative"><img src={teamImage} alt="ADS consultants reviewing research and regional maps" loading="lazy" width={1408} height={912} className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-float"/><div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-glass-border bg-glass p-5 shadow-float backdrop-blur-xl sm:left-auto sm:w-72"><p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">Our reach</p><p className="mt-2 text-sm font-semibold leading-6">Five offices supporting deployment across three countries.</p></div></div></div></section>

    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10"><div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Selected experience" title="Proven in the field." /><Button asChild variant="soft"><Link to="/insights">View project highlights <ArrowRight /></Link></Button></div><div className="mt-12 divide-y divide-border border-y border-border">{projects.slice(0,3).map((project) => <Link to="/insights" key={project.code} className="group grid gap-4 py-7 transition-colors hover:bg-card sm:grid-cols-[100px_1fr_180px_24px] sm:items-center sm:px-4"><strong className="text-sm text-primary">{project.code}</strong><h3 className="text-lg font-bold tracking-[-0.025em]">{project.title}</h3><span className="text-xs text-muted-foreground">{project.funder}</span><ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" /></Link>)}</div></section>
  </PageTransition>;
}