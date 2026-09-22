import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/ads-hero-reference.jpg";

const links = [
  ["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/expertise", "Expertise"], ["/insights", "Insights"], ["/contact", "Contact"],
] as const;

function HeroHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-[5.25vw] pt-6 lg:pt-[34px]">
      <div className="flex h-[70px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-hero-white" aria-label="ADS home">
          <span className="text-[2.6rem] font-extrabold leading-none tracking-[-0.06em] lg:text-[3.3rem]">ADS</span>
          <span className="h-10 w-px bg-hero-white/50 lg:h-12" />
          <span className="text-[0.95rem] font-medium leading-[1.15] lg:text-[1.2rem]">Alliance for<br />Development Solutions</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex xl:gap-12" aria-label="Main navigation">
          {links.map(([to, label]) => (
            <Link key={to} to={to} activeOptions={{ exact: to === "/" }} className="hero-nav-link" activeProps={{ className: "hero-nav-link-active" }}>{label}</Link>
          ))}
        </nav>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid size-11 place-items-center rounded-md text-hero-white focus-visible:outline-2 focus-visible:outline-hero-accent lg:hidden">
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      {open && (
        <nav className="mt-3 grid gap-1 rounded-xl border border-hero-divider bg-hero-dark/95 p-3 lg:hidden" aria-label="Mobile navigation">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} activeOptions={{ exact: to === "/" }} className="rounded-lg px-4 py-3 text-base font-medium text-hero-white/80 hover:bg-hero-white/10" activeProps={{ className: "!text-hero-accent" }}>{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function HeroActions() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <Link to="/contact" className="group inline-flex h-16 items-center justify-center gap-4 rounded-[10px] bg-hero-green px-9 text-[1.06rem] font-semibold text-hero-white transition-colors hover:bg-hero-green-hover">
        Start a conversation <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
      </Link>
      <Link to="/services" className="inline-flex h-16 items-center justify-center rounded-[10px] border border-hero-white/70 px-9 text-[1.06rem] font-semibold text-hero-white transition-colors hover:bg-hero-white/10">
        Explore our work
      </Link>
    </div>
  );
}

function CountryStrip() {
  return (
    <div className="absolute inset-x-0 bottom-8 z-20 flex items-center justify-center gap-4 px-[5.25vw] sm:bottom-10 sm:gap-8">
      <span className="h-px w-10 bg-hero-white/45 sm:w-40 lg:w-80" />
      <p className="flex items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-hero-white/90 sm:gap-6 sm:text-[0.9rem]">
        Somalia <span className="size-1.5 rounded-full bg-hero-accent-2" /> Kenya <span className="size-1.5 rounded-full bg-hero-accent-2" /> Ethiopia
      </p>
      <span className="h-px w-10 bg-hero-white/45 sm:w-40 lg:w-80" />
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-hero-dark">
      <img src={heroImage} alt="ADS researcher with a tablet speaking with community members" width={1920} height={1088} className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center] lg:object-[58%_center]" />
      <div className="hero-overlay absolute inset-0 -z-10" />
      <HeroHeader />
      <div className="flex min-h-[100svh] flex-col px-[5.25vw] pb-32 pt-[22vh] sm:pt-[26vh]">
        <div className="reveal w-full max-w-[720px]">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.36em] text-hero-white/70 sm:text-[0.95rem]">Knowledge for lasting impact</p>
          <h1 className="mt-6 text-[clamp(48px,14vw,68px)] font-bold leading-[0.92] tracking-[-0.045em] text-hero-white md:text-[clamp(56px,7vw,82px)] xl:text-[clamp(64px,6.6vw,108px)]">
            <span className="block whitespace-nowrap">Evidence for</span>
            <span className="hero-gradient-text block whitespace-nowrap pb-2">what’s next.</span>
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-[1.5] text-hero-muted sm:text-[1.3rem]">We identify what matters, fix what’s broken, and build practical paths to stronger performance.</p>
          <HeroActions />
        </div>
      </div>
      <CountryStrip />
    </section>
  );
}
