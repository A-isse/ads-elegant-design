import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { WhatWeDoSection } from "@/components/what-we-do";
import { OurApproachSection } from "@/components/our-approach";
import { HomeHero } from "@/components/home-hero";
import { SelectedWorkSection } from "@/components/home/selected-work";
import { InsightsSection } from "@/components/home/insights";
import { FinalCtaSection } from "@/components/home/final-cta";
import { TrustBar, ToolingSection } from "@/components/home/trust-bar";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "ADSSOMALIA — Evidence that moves organizations forward" },
    { name: "description", content: "Independent monitoring, research, evaluation, and advisory services across Somalia and the Horn of Africa." },
    { property: "og:title", content: "ADSSOMALIA — Evidence that moves organizations forward" },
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
    <TrustBar />
    <WhatWeDoSection />
    <OurApproachSection />
    <ToolingSection />
    <SelectedWorkSection />
    <InsightsSection />
    <FinalCtaSection />
  </main>;
}