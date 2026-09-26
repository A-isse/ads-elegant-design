import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const navLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/contact", "Contact Us"],
] as const;

/** Probe point (px from viewport top) used to decide which section sits behind the header. */
const PROBE_Y = 36;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const sections = () => Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme]"));

    const measure = () => {
      ticking.current = false;
      const y = window.scrollY;

      // --- contrast ---
      let theme: string | null = null;
      for (const el of sections()) {
        const r = el.getBoundingClientRect();
        if (r.top <= PROBE_Y && r.bottom > PROBE_Y) theme = el.dataset["headerTheme"] ?? null;
      }
      setDark(theme === "dark");

      // --- hide on scroll down / reveal on scroll up ---
      const delta = y - lastY.current;
      if (y < 80) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY.current = y;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    lastY.current = window.scrollY;
    setHidden(false);
  }, [pathname]);

  const tone = dark ? "text-hero-white" : "text-wwd-deep";
  const rule = dark ? "bg-hero-white/45" : "bg-wwd-deep/30";

  return (
    <header
      data-theme={dark ? "dark" : "light"}
      className={`site-header fixed inset-x-0 top-0 z-50 ${hidden && !open ? "site-header-hidden" : ""}`}
    >
      <div className="container-site flex h-[72px] items-center justify-between lg:h-[84px]">
        <Link to="/" aria-label="ADS home" className={`flex items-center gap-3 transition-colors duration-[250ms] ${tone}`}>
          <span className="text-[2rem] font-extrabold leading-none tracking-[-0.055em] lg:text-[2.35rem]">ADS</span>
          <span className={`h-8 w-px transition-colors duration-[250ms] lg:h-9 ${rule}`} />
          <span className="hidden text-[0.78rem] font-bold leading-[1.15] sm:block lg:text-[0.88rem]">
            Alliance for
            <br />
            Development Solutions
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex xl:gap-10" aria-label="Main navigation">
          {navLinks.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className={`nav-link ${tone}`}
              activeProps={{ className: "nav-link-active" }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className={`group inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[0.9rem] font-semibold transition-all duration-[250ms] ${
              dark
                ? "border-hero-white/50 text-hero-white hover:bg-hero-white hover:text-wwd-deep"
                : "border-wwd-deep/25 text-wwd-deep hover:bg-wwd-deep hover:text-hero-white"
            }`}
          >
            Get in touch <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`grid size-11 place-items-center rounded-full transition-colors duration-[250ms] lg:hidden ${tone}`}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="container-site pb-4">
          <nav className="grid gap-1 rounded-[22px] border border-wwd-deep/10 bg-wwd-card/95 p-3 shadow-float backdrop-blur-xl" aria-label="Mobile navigation">
            {navLinks.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-[0.95rem] font-semibold text-wwd-title/80 transition-colors hover:bg-wwd-pale"
                activeProps={{ className: "!text-wwd-deep bg-wwd-pale" }}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-wwd-deep text-[0.95rem] font-semibold text-hero-white"
            >
              Get in touch <ArrowRight className="size-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
