import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { offices } from "@/lib/site-data";

const links = [
  ["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/expertise", "Expertise"], ["/insights", "Insights"], ["/contact", "Contact"],
] as const;

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="ADS home">
      <span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] bg-primary text-sm font-extrabold text-primary-foreground shadow-brand transition-transform duration-300 group-hover:-rotate-3">ADS</span>
      {!compact && <span className="hidden leading-tight sm:block"><strong className="block text-[0.78rem] font-bold text-foreground">Alliance for</strong><span className="block text-[0.7rem] text-muted-foreground">Development Solutions</span></span>}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-glass-border bg-glass px-3 shadow-float backdrop-blur-xl sm:px-4">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map(([to, label]) => <Link key={to} to={to} activeOptions={{ exact: to === "/" }} className="nav-link" activeProps={{ className: "nav-link-active" }}>{label}</Link>)}
        </nav>
        <div className="hidden lg:block"><Button asChild variant="brand" size="lg"><Link to="/contact">Start a conversation <ArrowUpRight /></Link></Button></div>
        <Button aria-label={open ? "Close menu" : "Open menu"} variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</Button>
      </div>
      <div className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-glass-border bg-glass shadow-float backdrop-blur-xl transition-all duration-300 lg:hidden ${open ? "max-h-[32rem] p-3 opacity-100" : "max-h-0 border-transparent p-0 opacity-0"}`}>
        <nav className="grid gap-1" aria-label="Mobile navigation">
          {links.map(([to, label]) => <Link key={to} to={to} activeOptions={{ exact: to === "/" }} className="mobile-nav-link" activeProps={{ className: "mobile-nav-link-active" }}>{label}</Link>)}
          <Button asChild variant="brand" size="lg" className="mt-2 w-full"><Link to="/contact">Start a conversation <ArrowUpRight /></Link></Button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-ink-border pb-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div><Brand compact /><p className="mt-5 max-w-sm text-sm leading-6 text-ink-muted">Independent, evidence-based consulting for organizations working across Somalia and the wider Horn of Africa.</p><a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-foreground" href="mailto:info@adsconstancy.com"><Mail className="size-4" /> info@adsconstancy.com</a></div>
          <div><p className="footer-title">Explore</p><div className="mt-4 grid gap-3">{links.slice(1).map(([to,label]) => <Link className="footer-link" key={to} to={to}>{label}</Link>)}</div></div>
          <div><p className="footer-title">Our offices</p><div className="mt-4 flex flex-wrap gap-2">{offices.map((office) => <span className="office-pill" key={office}>{office}</span>)}</div></div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Alliance for Development Solutions.</p><div className="flex gap-5"><Link className="footer-link" to="/privacy">Privacy policy</Link><span>Knowledge • Performance • Results</span></div></div>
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
  return <section className="relative"><div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:px-10 lg:pb-24 lg:pt-24"><div><p className="eyebrow">{eyebrow}</p><h1 className="page-title mt-5">{title}</h1></div><div><p className="text-lg leading-8 text-muted-foreground">{text}</p>{aside}</div></div></section>;
}

export function CutoutIcon({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "blue" | "lime" }) {
  return <span className={`cutout-icon cutout-${tone}`}>{children}</span>;
}
