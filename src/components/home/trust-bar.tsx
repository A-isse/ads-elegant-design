import { Cpu, Database, Fingerprint, LineChart, MapPinned, ShieldCheck } from "lucide-react";
import { WRAP, SectionLabel } from "@/components/home/ui";

/** Funders and partners named in ADS's verified records. Logos are pre-rendered deep-green PNGs with transparent cutouts. */
const partners: { name: string; logo?: string; h: string }[] = [
  { name: "USAID", logo: "/partners/usaid.png", h: "h-11 lg:h-12" },
  { name: "The World Bank", logo: "/partners/world-bank.png", h: "h-8 lg:h-9" },
  { name: "Federal Government of Somalia — Ministry of Finance", logo: "/partners/somalia-arms.png", h: "h-14 lg:h-16" },
  { name: "UK aid", logo: "/partners/uk-aid.png", h: "h-14 lg:h-16" },
  { name: "IBTCI", logo: "/partners/ibtci.png", h: "h-14 lg:h-16" },
  { name: "Coffey International Development", h: "" },
];

function PartnerLogo({ p }: { p: (typeof partners)[number] }) {
  if (!p.logo) {
    return (
      <span className="flex flex-col items-center justify-center leading-none text-wwd-deep">
        <span className="text-[26px] font-extrabold lowercase tracking-[-0.04em]">coffey</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em]">International Development</span>
      </span>
    );
  }
  return <img src={p.logo} alt={p.name} loading="lazy" className={`${p.h} w-auto object-contain`} />;
}

export function TrustBar() {
  return (
    <section data-header-theme="light" className="bg-wwd-bg py-10 lg:py-12">
      <div className={WRAP}>
        <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.24em] text-wwd-muted">Trusted on programmes funded and led by</p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 lg:justify-between lg:gap-x-8">
          {partners.map((p) => (
            <li key={p.name} title={p.name} className="flex items-center opacity-85 transition-opacity duration-300 hover:opacity-100">
              <PartnerLogo p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const tools = [
  { name: "ODK", text: "Mobile, offline-ready field data collection.", icon: Database },
  { name: "KoboToolbox", text: "Structured surveys and real-time submissions.", icon: MapPinned },
  { name: "AskiaFace", text: "Managed survey collection on tablets and phones.", icon: Fingerprint },
  { name: "mFieldWork", text: "Field team coordination and tracking.", icon: Cpu },
  { name: "Plateau Compliance Solution", text: "Compliance and verification workflows.", icon: ShieldCheck },
  { name: "SPSS Statistics", text: "Rigorous statistical analysis and reporting.", icon: LineChart },
];

export function ToolingSection() {
  return (
    <section data-header-theme="dark" className="relative overflow-hidden bg-wwd-deep py-16 text-hero-white lg:py-20">
      <svg aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[420px] text-hero-white/[0.06]" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="100" cy="100" r="34" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      <div className={`${WRAP} relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
        <div className="reveal-on-scroll">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-wwd-pastel-card">Methodology & tooling</p>
          <h2 className="mt-4 text-[clamp(30px,3.2vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em]">Digital systems behind every finding.</h2>
          <p className="mt-4 max-w-[440px] text-[16px] leading-[1.7] text-hero-white/78">Mobile-first collection improves speed, accuracy, traceability and oversight — so the evidence we deliver can be checked, not just trusted.</p>
        </div>
        <ul className="reveal-on-scroll grid gap-3 sm:grid-cols-2">
          {tools.map(({ name, text, icon: Icon }) => (
            <li key={name} className="flex gap-4 rounded-[16px] border border-hero-white/12 bg-hero-white/[0.05] p-5 transition-colors duration-300 hover:bg-hero-white/[0.09]">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-hero-white/10 text-wwd-pastel-card"><Icon className="size-5" strokeWidth={1.8} /></span>
              <div>
                <p className="text-[15.5px] font-bold">{name}</p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-hero-white/72">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SectionTag({ children }: { children: React.ReactNode }) {
  return <SectionLabel>{children}</SectionLabel>;
}
