import { Cpu, Database, Fingerprint, LineChart, MapPinned, ShieldCheck } from "lucide-react";
import { WRAP, SectionLabel } from "@/components/home/ui";

/** Funders and partners named in ADS's verified project records. Logos are tinted deep green via CSS masks. */
const partners: { name: string; note: string; logo?: string; w: string }[] = [
  { name: "USAID", note: "SMLP · MEPS · SMP-II · SPSS", logo: "/partners/usaid.svg", w: "w-[150px]" },
  { name: "The World Bank", note: "SERP", logo: "/partners/world-bank.svg", w: "w-[170px]" },
  { name: "Federal Ministry of Finance", note: "Somalia · SERP", logo: "/partners/somalia-arms.svg", w: "w-[58px]" },
  { name: "Coffey International Development", note: "SPSCDFP", w: "" },
];

function PartnerLogo({ p }: { p: (typeof partners)[number] }) {
  if (!p.logo) {
    return (
      <span className="flex h-14 flex-col items-center justify-center leading-none text-wwd-deep">
        <span className="text-[26px] font-extrabold lowercase tracking-[-0.04em]">coffey</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em]">International Development</span>
      </span>
    );
  }
  return (
    <span className="flex h-14 items-center justify-center">
      <span
        role="img"
        aria-label={p.name}
        className={`block h-full ${p.w} bg-wwd-deep transition-opacity duration-300 group-hover:opacity-100 opacity-85`}
        style={{
          maskImage: `url(${p.logo})`, WebkitMaskImage: `url(${p.logo})`,
          maskSize: "contain", WebkitMaskSize: "contain",
          maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
          maskPosition: "center", WebkitMaskPosition: "center",
        }}
      />
    </span>
  );
}

export function TrustBar() {
  return (
    <section data-header-theme="light" className="border-b border-wwd-deep/10 bg-wwd-bg py-10 lg:py-12">
      <div className={WRAP}>
        <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.24em] text-wwd-muted">Trusted on programmes funded and led by</p>
        <ul className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-wwd-deep/10 bg-wwd-deep/10 lg:grid-cols-4">
          {partners.map((p) => (
            <li key={p.name} title={p.name} className="group flex flex-col items-center justify-center bg-wwd-bg px-4 py-7 text-center transition-colors duration-300 hover:bg-wwd-pastel-section">
              <PartnerLogo p={p} />
              {p.logo === "/partners/somalia-arms.svg" && <span className="mt-2 text-[12px] font-bold text-wwd-deep">Ministry of Finance</span>}
              <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-wwd-muted">{p.note}</span>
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
