import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { type ReactNode } from "react";
import { offices } from "@/lib/site-data";
import { navLinks as links } from "@/components/site-header";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="ADS home">
      <span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] bg-primary text-sm font-extrabold text-primary-foreground shadow-brand transition-transform duration-300 group-hover:-rotate-3">ADS</span>
      {!compact && <span className="hidden font-bold leading-tight sm:block"><strong className="block text-[0.78rem] font-extrabold text-foreground">Alliance for</strong><span className="block text-[0.7rem] text-muted-foreground">Development Solutions</span></span>}
    </Link>
  );
}

export function SiteFooter() {
  const col = "text-[14px] font-semibold text-hero-white";
  const lk = "text-[13.5px] text-hero-white/70 transition-colors duration-200 hover:text-hero-white";
  return (
    <footer data-header-theme="dark" className="relative overflow-hidden bg-wwd-deep text-hero-white">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1320px] pb-8 pt-14 sm:w-[calc(100%-80px)]">
        <div className="grid gap-10 border-b border-hero-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1.4fr]">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="ADS home"><span className="text-[34px] font-extrabold tracking-[-0.05em]">ADS</span><span className="border-l border-hero-white/30 pl-3 text-[10.5px] font-semibold uppercase leading-[1.35] tracking-[0.14em] text-hero-white/80">Alliance for<br />Development Solutions</span></Link>
            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.6] text-hero-white/70">Independent, evidence-based consulting across Somalia and the wider Horn of Africa.</p>
          </div>
          <div><p className={col}>Quick links</p><div className="mt-4 grid gap-2.5">{links.map(([to, label]) => <Link className={lk} key={to} to={to}>{label}</Link>)}</div></div>
          <div>
            <p className={col}>Stay in touch</p>
            <p className="mt-4 text-[13.5px] text-hero-white/70">Offices in {offices.join(", ")}.</p>
            <a className="mt-4 inline-flex items-center gap-2 text-[13.5px] text-hero-white/80 hover:text-hero-white" href="mailto:info@adsconstancy.com"><Mail className="size-4" /> info@adsconstancy.com</a>
            <Link to="/contact" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-hero-white px-5 text-[13.5px] font-semibold text-wwd-deep transition-transform duration-200 hover:-translate-y-0.5">Start a conversation <ArrowRight className="size-4" /></Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[12.5px] text-hero-white/65 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Alliance for Development Solutions. All rights reserved.</p></div>
      </div>
    </footer>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return <main className="page-enter overflow-hidden pt-24">{children}</main>;
}

export function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow: string; title: string; text?: string; align?: "left" | "center" }) {
  return <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}><p className="eyebrow">{eyebrow}</p><h2 className="section-title mt-4">{title}</h2>{text && <p className="section-copy mt-5">{text}</p>}</div>;
}

export function PageHero({ eyebrow, title, text, aside }: { eyebrow: string; title: string; text: string; aside?: ReactNode }) {
  return <section className="relative"><div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:px-10 lg:pb-24 lg:pt-24"><div><p className="eyebrow">{eyebrow}</p><h1 className="page-title mt-5">{title}</h1></div><div><p className="text-[19px] leading-8 text-muted-foreground">{text}</p>{aside}</div></div></section>;
}

export function CutoutIcon({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "blue" | "lime" }) {
  return <span className={`cutout-icon cutout-${tone}`}>{children}</span>;
}
