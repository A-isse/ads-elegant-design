import { useState } from "react";
import { ArrowRight } from "lucide-react";
import understandImg from "@/assets/approach-understand.jpg";
import investigateImg from "@/assets/ads-field-research.jpg";
import designImg from "@/assets/ads-team-insights.jpg";
import deliverImg from "@/assets/approach-deliver.jpg";

const stages = [
  { id: 1, number: "01", title: "Understand", description: "Context before conclusions.", image: understandImg, alt: "ADS consultant listening to community elders under an acacia tree", caption: "Listen first.", position: "40% 40%" },
  { id: 2, number: "02", title: "Investigate", description: "Evidence from the ground.", image: investigateImg, alt: "ADS researcher conducting a field interview and taking notes", caption: "Real insights.", position: "50% 40%" },
  { id: 3, number: "03", title: "Design", description: "Solutions built for reality.", image: designImg, alt: "ADS team reviewing research findings and regional maps together", caption: "Built together.", position: "50% 45%" },
  { id: 4, number: "04", title: "Deliver", description: "Action that creates measurable progress.", image: deliverImg, alt: "Field monitor checking progress at a newly built water point", caption: "Progress that lasts.", position: "35% 40%" },
];

export function OurApproachSection() {
  const [active, setActive] = useState(1);
  const current = stages.find((s) => s.id === active)!;

  return (
    <section className="bg-wwd-bg" aria-labelledby="our-approach-title">
      <div className="container-site grid gap-10 pb-[clamp(56px,6.5vw,88px)] pt-4 min-[900px]:grid-cols-[1.15fr_1fr] min-[900px]:gap-10 xl:gap-14">
        <div className="reveal-on-scroll">
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-wwd-green sm:text-[15px]">Our approach</p>
          <h2 id="our-approach-title" className="mt-4 heading-display text-[clamp(36px,4vw,60px)] text-wwd-title">
            From evidence<br />to action.
          </h2>
          <p className="mt-5 max-w-[560px] text-[16px] leading-[1.55] text-wwd-muted sm:text-[17.5px]">
            We listen, learn and work alongside communities and partners to turn evidence into practical solutions that create lasting change.
          </p>
          <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-[12px] border border-black/5 min-[900px]:aspect-[16/9]">
            {stages.map((s) => (
              <img key={s.id} src={s.image} alt={s.id === active ? s.alt : ""} aria-hidden={s.id !== active} width={1600} height={912}
                style={{ objectPosition: s.position }}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(.22,1,.36,1)] ${s.id === active ? "scale-100 opacity-100" : "scale-[1.015] opacity-0"}`} />
            ))}
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/35 to-transparent" aria-hidden />
            <div className="absolute left-7 top-7 sm:left-10 sm:top-9" aria-live="polite">
              <p key={current.id} className="animate-fade-in text-[clamp(17px,1.4vw,21px)] font-medium tracking-[-0.01em] leading-tight text-hero-white">{current.caption}</p>
              <span className="mt-4 block h-px w-10 bg-hero-accent" aria-hidden />
            </div>
          </div>
        </div>

        <div className="relative self-center reveal-on-scroll" style={{ ["--d" as string]: "90ms" }}>
          <span className="absolute bottom-2 left-[9px] top-2 w-px bg-wwd-green/60 sm:left-[11px]" aria-hidden />
          <ul>
            {stages.map((s, i) => {
              const on = s.id === active;
              return (
                <li key={s.id} className="relative">
                  <button type="button" aria-pressed={on} onMouseEnter={() => setActive(s.id)} onFocus={() => setActive(s.id)} onClick={() => setActive(s.id)}
                    className="group flex min-h-[88px] lg:min-h-[108px] w-full cursor-pointer items-center text-left focus-visible:outline-none">
                    <span className="relative z-10 flex w-[20px] shrink-0 justify-center sm:w-6">
                      <span className={`block rounded-full bg-wwd-green transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "size-[18px] shadow-[0_0_0_7px_rgb(0_120_80/0.10)]" : "size-[11px]"}`} />
                    </span>
                    <span className={`ml-4 flex flex-1 items-center gap-5 rounded-[11px] px-4 py-4 transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] sm:ml-6 sm:gap-7 sm:px-6 lg:py-5 ${on ? "bg-wwd-green/[0.04]" : ""} group-focus-visible:ring-2 group-focus-visible:ring-wwd-green`}>
                      <span className={`w-[64px] shrink-0 text-[46px] font-semibold leading-none tracking-[-0.04em] transition-colors duration-300 sm:w-[86px] lg:w-[100px] lg:text-[clamp(52px,4.4vw,66px)] ${on ? "text-wwd-green" : "text-[rgb(40_90_70/0.16)]"}`}>{s.number}</span>
                      <span className="flex-1">
                        <span className={`block text-[22px] font-semibold tracking-[-0.02em] leading-tight transition-colors duration-300 lg:text-[clamp(22px,1.8vw,28px)] ${on ? "text-wwd-green" : "text-wwd-title"}`}>{s.title}</span>
                        <span className="mt-1 block text-[15px] leading-[1.45] text-wwd-muted lg:text-[17px]">{s.description}</span>
                      </span>
                      <ArrowRight className={`size-6 shrink-0 text-wwd-green transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} aria-hidden />
                    </span>
                  </button>
                  {i < stages.length - 1 && <span className="ml-[44px] block h-px bg-[rgb(25_50_45/0.14)] sm:ml-[54px]" aria-hidden />}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
