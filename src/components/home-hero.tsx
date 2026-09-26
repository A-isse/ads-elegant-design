import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/ads-hero-reference.jpg";

function HeroActions() {
  return (
    <div className="mt-8 flex flex-col gap-[15px] sm:flex-row">
      <Link to="/contact" className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-hero-green px-7 text-[0.97rem] font-semibold text-hero-white transition-colors hover:bg-hero-green-hover lg:h-[55px]">
        Start a conversation <ArrowRight className="size-[17px] transition-transform group-hover:translate-x-1" />
      </Link>
      <Link to="/projects" className="inline-flex h-[52px] items-center justify-center rounded-full border border-hero-white/55 px-7 text-[0.97rem] font-semibold text-hero-white transition-colors hover:bg-hero-white/10 lg:h-[55px]">
        Explore our work
      </Link>
    </div>
  );
}

function CountryStrip() {
  return (
    <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-4 px-[5vw] sm:bottom-[30px] sm:gap-7">
      <span className="h-px w-10 bg-hero-white/30 sm:w-40 lg:w-[360px]" />
      <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-hero-white/85 sm:gap-5 sm:text-[0.72rem]">
        Somalia <span className="size-1 rounded-full bg-hero-accent-2" /> Kenya <span className="size-1 rounded-full bg-hero-accent-2" /> Ethiopia
      </p>
      <span className="h-px w-10 bg-hero-white/30 sm:w-40 lg:w-[360px]" />
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-hero-dark">
      <img src={heroImage} alt="ADS researcher with a tablet speaking with community members" width={1920} height={1088} className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center] lg:object-[58%_center]" />
      <div className="hero-overlay absolute inset-0 -z-10" />
      <HeroHeader />
      <div className="flex min-h-[100svh] flex-col px-[5vw] pb-28 pt-[22vh] sm:pt-[28vh]">
        <div className="reveal w-full max-w-[560px]">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.32em] text-hero-white/70 sm:text-[0.78rem]">Knowledge for lasting impact</p>
          <h1 className="mt-6 text-[clamp(44px,12vw,56px)] font-bold leading-[0.95] tracking-[-0.035em] text-hero-white md:text-[clamp(52px,6vw,68px)] xl:text-[clamp(58px,5.2vw,84px)]">
            <span className="block whitespace-nowrap">Evidence for</span>
            <span className="hero-gradient-text block whitespace-nowrap pb-1">what’s next.</span>
          </h1>
          <p className="mt-[26px] max-w-[520px] text-[clamp(16px,1.25vw,18px)] leading-[1.55] text-hero-muted">We identify what matters, fix what’s broken, and build practical paths to stronger performance.</p>
          <HeroActions />
        </div>
      </div>
      <CountryStrip />
    </section>
  );
}
