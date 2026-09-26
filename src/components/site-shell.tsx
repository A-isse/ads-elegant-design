import { Link } from "@tanstack/react-router";
import { Globe2, Mail, MapPin } from "lucide-react";
import { type ReactNode } from "react";
import { LeafMark, Wordmark } from "@/components/leaf-mark";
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
  const col = "text-[15px] font-semibold text-hero-white";
  const lk = "text-[14px] text-hero-white/75 transition-colors duration-200 hover:text-hero-white";
  const row = "flex items-center gap-3 text-[14px] text-hero-white/80";
  return (
    <footer data-header-theme="dark" className="relative overflow-hidden bg-wwd-deep text-hero-white">
      <LeafMark className="pointer-events-none absolute -bottom-16 -right-10 size-[360px] text-hero-white/[0.06]" />
      <div className="relative mx-auto w-[calc(100%-40px)] max-w-[1320px] pb-8 pt-14 sm:w-[calc(100%-80px)]">
        <div className="grid gap-10 border-b border-hero-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr]">
          <div>
            <Link to="/" aria-label="ADS home"><Wordmark className="text-[2.2rem]" /></Link>
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.65] text-hero-white/75">Turning evidence into decisions for a more resilient and inclusive Somalia and East Africa.</p>
          </div>
          <div><p className={col}>Quick Links</p><div className="mt-4 grid gap-2.5">{links.map(([to, label]) => <Link className={lk} key={to} to={to}>{label}</Link>)}</div></div>
          <div>
            <p className={col}>Get in touch</p>
            <div className="mt-4 grid gap-3">
              <a className={`${row} hover:text-hero-white`} href="mailto:info@adsconstancy.com"><Mail className="size-4" /> info@adsconstancy.com</a>
              <span className={row}><MapPin className="size-4" /> Mogadishu, Somalia</span>
              <span className={row}><Globe2 className="size-4" /> Somalia · Kenya · Ethiopia</span>
            </div>
          </div>
        </div>
        <p className="pt-6 text-[13px] text-hero-white/65">© 2026 Alliance for Development Solutions. All rights reserved.</p>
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
