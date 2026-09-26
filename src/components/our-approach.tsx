import { useState } from "react";
import { Play } from "lucide-react";
import understandImg from "@/assets/approach-understand-generated.jpg";
import investigateImg from "@/assets/approach-investigate-generated.jpg";
import designImg from "@/assets/approach-design-generated.jpg";
import deliverImg from "@/assets/approach-deliver-generated.jpg";
import { WRAP, EASE, SectionLabel, SectionTitle, LeafDecor } from "@/components/home/ui";

const stages = [
  { id: 1, number: "01", title: "Understand", description: "Listen, explore and build a shared understanding of complex contexts.", image: understandImg, alt: "Illustrative East African relief map and compass on a pale worktable", position: "50% 50%" },
  { id: 2, number: "02", title: "Investigate", description: "Generate robust, context-driven evidence.", image: investigateImg, alt: "Illustrative research maps beneath a magnifying glass and green notebook", position: "50% 50%" },
  { id: 3, number: "03", title: "Design", description: "Co-create practical solutions with partners.", image: designImg, alt: "Illustrative planning diagrams and green geometric blocks on a worktable", position: "50% 50%" },
  { id: 4, number: "04", title: "Deliver", description: "Support implementation and measure impact.", image: deliverImg, alt: "Illustrative completed water point and green water tank in a rural landscape", position: "50% 50%" },
];

export function OurApproachSection() {
  const [active, setActive] = useState(1);

  return (
    <section className="relative overflow-hidden bg-wwd-pastel-section py-16 lg:py-20" aria-labelledby="our-approach-title">
      <LeafDecor className="-bottom-10 right-0 h-80 w-52" />
      <div className={`${WRAP} relative grid gap-10 min-[900px]:grid-cols-[1.05fr_1fr] min-[900px]:items-center lg:gap-14`}>
        <div className="reveal-on-scroll">
          <SectionLabel>Our approach</SectionLabel>
          <SectionTitle id="our-approach-title">From evidence<br />to action.</SectionTitle>
          <p className="mt-4 max-w-[520px] text-[17px] leading-[1.65] text-wwd-muted">We work in partnership with communities, governments and organisations to ensure evidence leads to meaningful and lasting change.</p>
          <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-[18px] shadow-[0_10px_30px_rgb(15_35_30/0.08)]">
            {stages.map((s) => (
              <img key={s.id} src={s.image} alt={s.id === active ? s.alt : ""} aria-hidden={s.id !== active} width={1400} height={900} style={{ objectPosition: s.position }}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[450ms] ${EASE} ${s.id === active ? "scale-100 opacity-100" : "scale-[1.01] opacity-0"}`} />
            ))}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" aria-hidden />
            <div className="absolute bottom-5 left-5 flex items-center gap-3.5 sm:bottom-6 sm:left-6" aria-hidden>
              <span className="grid size-12 place-items-center rounded-full bg-hero-white text-wwd-deep"><Play className="ml-0.5 size-5 fill-current" /></span>
              <span><strong className="block text-[15px] font-bold text-hero-white">People. Evidence. Change.</strong><span className="text-[12.5px] font-medium text-hero-white/80">How we work</span></span>
            </div>
          </div>
        </div>

        <div className="relative reveal-on-scroll" style={{ ["--d" as string]: "90ms" }}>
          <span className="absolute bottom-10 left-[13px] top-10 w-px bg-wwd-deep/40" aria-hidden />
          <ul className="grid gap-3">
            {stages.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <button type="button" aria-pressed={on} onMouseEnter={() => setActive(s.id)} onFocus={() => setActive(s.id)} onClick={() => setActive(s.id)}
                    className="group flex w-full items-center gap-4 text-left focus-visible:outline-none sm:gap-6">
                    <span className="relative z-10 grid size-[27px] shrink-0 place-items-center rounded-full border border-wwd-deep/40 bg-wwd-pastel-section">
                      <span className={`block rounded-full bg-wwd-deep transition-all duration-300 ${EASE} ${on ? "size-[15px]" : "size-[9px]"}`} />
                    </span>
                    <span className={`flex min-h-[94px] flex-1 items-center gap-4 rounded-[14px] border px-4 py-4 transition-colors duration-300 ${EASE} group-focus-visible:ring-2 group-focus-visible:ring-wwd-green sm:gap-5 sm:px-5 ${on ? "border-wwd-deep/15 bg-wwd-pastel-card shadow-soft" : "border-wwd-deep/5 bg-wwd-card/65"}`}>
                      <span className={`grid size-14 shrink-0 place-items-center rounded-full text-[22px] font-extrabold tracking-[-0.03em] transition-colors duration-300 ${on ? "bg-wwd-deep text-hero-white" : "bg-wwd-pale text-wwd-deep/70"}`}>{s.number}</span>
                      <span className="min-w-0">
                        <span className={`block text-[19px] font-bold tracking-[-0.015em] transition-colors duration-300 ${on ? "text-wwd-deep" : "text-wwd-title"}`}>{s.title}</span>
                        <span className="mt-0.5 block text-[14.5px] font-medium leading-[1.5] text-wwd-muted">{s.description}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
