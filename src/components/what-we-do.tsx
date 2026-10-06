import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Users } from "lucide-react";
import monitoringImg from "@/assets/svc-monitoring-ads.jpg";
import { WRAP, EASE, SectionLabel, PillButton } from "@/components/home/ui";

const supportingServices = [
  {
    title: "Research & Evaluation",
    description: "Rigorous research, surveys and evaluations that turn complex field data into clear findings and practical recommendations.",
    icon: BarChart3,
    dark: true,
  },
  {
    title: "Business & Advisory",
    description: "Practical advice, organizational assessments and roadmaps that strengthen institutions and turn findings into action.",
    icon: Users,
    dark: false,
  },
];

export function WhatWeDoSection() {
  return (
    <section className="bg-wwd-bg py-14 sm:py-16 lg:py-20" aria-labelledby="what-we-do-title" data-header-theme="light">
      <div className={WRAP}>
        <header className="reveal-on-scroll mx-auto max-w-[880px] text-center">
          <SectionLabel>What we do</SectionLabel>
          <h2 id="what-we-do-title" className="mt-3 text-[32px] font-bold leading-[1.15] tracking-normal text-wwd-title sm:text-[40px] lg:text-[44px]">Clarity in complex environments.</h2>
        </header>

        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[1.4fr_1fr]">
          <article className="reveal-on-scroll group relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[14px] bg-wwd-deep sm:min-h-[540px] lg:min-h-[580px]" data-header-theme="dark">
            <img src={monitoringImg} alt="A field monitor verifying a water point with a tablet" loading="lazy" width={1536} height={1024} className={`absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center] transition-transform duration-700 ${EASE} group-hover:scale-[1.025]`} />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-wwd-deep via-wwd-deep/55 to-transparent" />
            <div className="p-7 sm:p-9 lg:p-10">
              <h3 className="text-[26px] font-bold leading-[1.2] tracking-normal text-hero-white sm:text-[30px]">Third-Party Monitoring</h3>
              <p className="mt-3 max-w-[510px] text-[15px] leading-[1.7] text-hero-white/85 sm:text-[16px]">Independent field verification that makes delivery accountable. We assess implementation, beneficiary reach and results to support better decisions in complex environments.</p>
              <PillButton to="/projects" variant="inverse" className="mt-6">Explore our work</PillButton>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            {supportingServices.map(({ title, description, icon: Icon, dark }) => (
              <Link key={title} to="/projects" aria-label={`Explore ${title} projects`} data-header-theme={dark ? "dark" : "light"} className={`reveal-on-scroll group flex min-w-0 flex-col rounded-[14px] p-7 transition-transform duration-300 ease-premium hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wwd-green sm:p-8 lg:p-9 ${dark ? "bg-wwd-deep text-hero-white" : "bg-wwd-pastel-card text-wwd-title"}`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-hero-white text-wwd-deep" aria-hidden><Icon className="size-6" strokeWidth={2} /></span>
                <h3 className="mt-5 text-[23px] font-bold leading-[1.25] tracking-normal sm:text-[25px]">{title}</h3>
                <p className={`mt-3 text-[15px] leading-[1.7] ${dark ? "text-hero-white/80" : "text-wwd-deep/85"}`}>{description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold lg:mt-auto lg:pt-5">Learn more <ArrowRight aria-hidden className={`size-4 transition-transform duration-200 ${EASE} group-hover:translate-x-1`} /></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}