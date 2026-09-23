import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { offices } from "@/lib/site-data";

const links = [
  ["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/insights", "Projects"], ["/insights", "Insights"], ["/contact", "Contact"],
] as const;

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="ADS home">
      <span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] bg-primary text-sm font-extrabold text-primary-foreground shadow-brand transition-transform duration-300 group-hover:-rotate-3">ADS</span>
      {!compact && <span className="hidden font-bold leading-tight sm:block"><strong className="block text-[0.78rem] font-extrabold text-foreground">Alliance for</strong><span className="block text-[0.7rem] text-muted-foreground">Development Solutions</span></span>}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-wwd-deep text-hero-white">
      <div className="container-site flex h-16 items-center justify-between sm:h-[72px]">
        <Link to="/" className="flex items-center gap-3 text-hero-white" aria-label="ADS home"><span className="text-[2rem] font-extrabold leading-none tracking-[-0.05em]">ADS</span><span className="h-7 w-px bg-hero-white/35" /><span className="hidden text-[11px] font-bold leading-tight sm:block">Alliance for<br />Development Solutions</span></Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map(([to, label], index) => index === 3
            ? <Link key={`${to}-${label}`} to={to} activeOptions={{ exact: false, includeSearch: false }} className="inner-nav-link">{label}</Link>
            : <Link key={`${to}-${label}`} to={to} activeOptions={{ exact: to === "/", includeSearch: false }} className="inner-nav-link" activeProps={{ className: "inner-nav-link-active" }}>{label}</Link>)}
        </nav>
        <div className="hidden lg:block"><Button asChild variant="secondary" size="lg" className="h-11 rounded-full bg-hero-white px-5 text-wwd-deep hover:bg-wwd-pale"><Link to="/contact">Get in touch <ArrowRight /></Link></Button></div>
        <Button aria-label={open ? "Close menu" : "Open menu"} variant="ghost" size="icon" className="text-hero-white hover:bg-hero-white/10 hover:text-hero-white lg:hidden" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</Button>
      </div>
      <div className={`container-site overflow-hidden border-t border-hero-white/15 bg-wwd-deep transition-all duration-300 lg:hidden ${open ? "max-h-[32rem] py-3 opacity-100" : "max-h-0 py-0 opacity-0"}`}>
        <nav className="grid gap-1" aria-label="Mobile navigation">
          {links.map(([to, label]) => <Link key={`${to}-${label}`} to={to} activeOptions={{ exact: to === "/" }} className="rounded-lg px-4 py-3 text-sm font-semibold text-hero-white/75 hover:bg-hero-white/10 hover:text-hero-white" activeProps={{ className: "!text-hero-white" }}>{label}</Link>)}
          <Button asChild variant="secondary" size="lg" className="mt-2 w-full rounded-full bg-hero-white text-wwd-deep"><Link to="/contact">Get in touch <ArrowRight /></Link></Button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const col = "text-[14px] font-semibold text-hero-white";
  const lk = "text-[13.5px] text-hero-white/70 transition-colors duration-200 hover:text-hero-white";
  return (
    <footer className="relative overflow-hidden bg-wwd-deep text-hero-white">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1320px] pb-8 pt-14 sm:w-[calc(100%-80px)]">
        <div className="grid gap-10 border-b border-hero-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.8fr_1.3fr]">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="ADS home"><span className="text-[34px] font-extrabold tracking-[-0.05em]">ADS</span><span className="border-l border-hero-white/30 pl-3 text-[10.5px] font-semibold uppercase leading-[1.35] tracking-[0.14em] text-hero-white/80">Alliance for<br />Development Solutions</span></Link>
            <p className="mt-4 max-w-[280px] text-[13.5px] leading-[1.6] text-hero-white/70">Independent, evidence-based consulting across Somalia and the wider Horn of Africa.</p>
          </div>
          <div><p className={col}>Quick links</p><div className="mt-4 grid gap-2.5">{links.map(([to,label]) => <Link className={lk} key={to} to={to}>{label}</Link>)}</div></div>
          <div><p className={col}>Services</p><div className="mt-4 grid gap-2.5">{["Third-Party Monitoring","Research & Evaluation","Business & Advisory"].map((s) => <Link className={lk} key={s} to="/services">{s}</Link>)}</div></div>
          <div><p className={col}>Resources</p><div className="mt-4 grid gap-2.5"><Link className={lk} to="/insights">Insights</Link><Link className={lk} to="/expertise">Expertise</Link><Link className={lk} to="/contact">Contact</Link><Link className={lk} to="/privacy">Privacy</Link></div></div>
          <div>
            <p className={col}>Stay in touch</p>
            <p className="mt-4 text-[13.5px] text-hero-white/70">Offices in {offices.join(", ")}.</p>
            <form className="mt-4 flex h-12 items-center rounded-full bg-hero-white pl-5 pr-1.5" onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get("email"); window.location.href = `mailto:info@adsconstancy.com?subject=Stay%20in%20touch&body=Please%20keep%20me%20updated:%20${encodeURIComponent(String(v ?? ""))}`; }}>
              <label htmlFor="footer-email" className="sr-only">Your email address</label>
              <input id="footer-email" name="email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 bg-transparent text-[14px] text-wwd-title placeholder:text-wwd-muted focus:outline-none" />
              <button type="submit" aria-label="Subscribe" className="grid size-9 place-items-center rounded-full bg-wwd-deep text-hero-white transition-transform duration-200 hover:translate-x-0.5"><ArrowRight className="size-4" /></button>
            </form>
            <a className="mt-4 inline-flex items-center gap-2 text-[13.5px] text-hero-white/80 hover:text-hero-white" href="mailto:info@adsconstancy.com"><Mail className="size-4" /> info@adsconstancy.com</a>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[12.5px] text-hero-white/65 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Alliance for Development Solutions. All rights reserved.</p><Link className="hover:text-hero-white" to="/privacy">Privacy</Link></div>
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
