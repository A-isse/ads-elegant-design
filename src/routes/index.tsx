import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site-shell";
import { projects } from "@/lib/site-data";
import { WhatWeDoSection } from "@/components/what-we-do";
import { OurApproachSection } from "@/components/our-approach";
import { HomeHero } from "@/components/home-hero";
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
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal-on-scroll").forEach((el) => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove("js-reveal"); };
  }, []);
  return <main className="page-enter overflow-hidden">
    <HomeHero />
    <WhatWeDoSection />
    <OurApproachSection />

    <section className="bg-surface-green"><div className="container-site section-pad grid gap-10 lg:grid-cols-2 lg:items-center"><div className="reveal-on-scroll"><p className="eyebrow">Built on context</p><h2 className="section-title mt-4">Local understanding.<br/>Professional standards.</h2><p className="section-copy mt-6">Across Somalia and the wider Horn of Africa, our teams turn field evidence into decisions that strengthen delivery, reduce risk, and create lasting value.</p><Button asChild variant="brand" size="lg" className="mt-8"><Link to="/about">Why partner with ADS <ArrowRight /></Link></Button></div><div className="relative"><img src={teamImage} alt="ADS consultants reviewing research and regional maps" loading="lazy" width={1408} height={912} className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-float"/><div className="absolute -bottom-5 left-5 right-5 rounded-[12px] border border-glass-border bg-glass p-5 shadow-float backdrop-blur-xl sm:left-auto sm:w-72"><p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">Our reach</p><p className="mt-2 text-sm font-semibold leading-6">Five offices supporting deployment across three countries.</p></div></div></div></section>

    <section className="container-site section-pad"><div className="reveal-on-scroll flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Selected experience" title="Proven in the field." /><Button asChild variant="soft"><Link to="/insights">View project highlights <ArrowRight /></Link></Button></div><div className="mt-10 divide-y divide-border border-y border-border">{projects.slice(0,3).map((project) => <Link to="/insights" key={project.code} className="group grid gap-4 py-7 transition-colors hover:bg-card sm:grid-cols-[100px_1fr_180px_24px] sm:items-center sm:px-4"><strong className="text-sm text-primary">{project.code}</strong><h3 className="text-lg font-bold tracking-[-0.025em]">{project.title}</h3><span className="text-xs text-muted-foreground">{project.funder}</span><ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" /></Link>)}</div></section>
  </main>;
}