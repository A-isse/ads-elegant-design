import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const WRAP = "mx-auto w-[calc(100%-40px)] max-w-[1320px] sm:w-[calc(100%-80px)]";
export const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-[11.5px] font-bold uppercase tracking-[0.26em] text-wwd-deep">{children}</p>;
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} className="mt-3 text-[clamp(32px,3.4vw,48px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-wwd-title">{children}</h2>;
}

type To = "/" | "/about" | "/services" | "/expertise" | "/insights" | "/contact" | "/privacy";

export function PillButton({ to, children, variant = "primary", className = "" }: { to: To; children: ReactNode; variant?: "primary" | "soft" | "inverse"; className?: string }) {
  const styles = variant === "primary"
    ? "bg-wwd-deep text-hero-white hover:bg-wwd-green-dark"
    : variant === "inverse"
      ? "bg-hero-white text-wwd-deep hover:bg-wwd-bg2"
      : "bg-wwd-pale text-wwd-deep hover:bg-[#e3ebdd]";
  return (
    <Link to={to} className={`group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full px-6 text-[14.5px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wwd-green ${styles} ${className}`}>
      {children}<ArrowRight className={`size-4 transition-transform duration-200 ${EASE} group-hover:translate-x-1`} aria-hidden />
    </Link>
  );
}

export function ArrowCircle({ light = false }: { light?: boolean }) {
  return (
    <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 ${EASE} group-hover:translate-x-1 ${light ? "border border-hero-white/60 text-hero-white" : "bg-wwd-bg2 text-wwd-title"}`}>
      <ArrowRight className="size-[18px]" />
    </span>
  );
}

export function LeafDecor({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 320" aria-hidden className={`pointer-events-none absolute text-wwd-green ${className}`} fill="currentColor">
      <path d="M150 10c30 40 30 90 0 120-20-35-20-80 0-120z" opacity=".07" />
      <path d="M100 120c45 10 75 45 80 95-45-5-75-40-80-95z" opacity=".06" />
      <path d="M120 200c-40 10-65 45-65 95 40-10 65-45 65-95z" opacity=".06" />
      <path d="M150 0v320" stroke="currentColor" strokeWidth="1.2" opacity=".08" fill="none" />
    </svg>
  );
}
