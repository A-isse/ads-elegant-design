import { Users } from "lucide-react";
import ctaImg from "@/assets/cta-partnership.jpg";
import { WRAP, SectionLabel, PillButton } from "./ui";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-wwd-bg" aria-labelledby="cta-title">
      <div className="absolute inset-y-0 right-0 hidden w-[68%] md:block" aria-hidden>
        <img src={ctaImg} alt="" loading="lazy" width={1600} height={912} className="absolute inset-0 h-full w-full scale-110 object-cover object-[60%_30%] opacity-60 blur-2xl" />
        <img src={ctaImg} alt="" loading="lazy" width={1600} height={912} className="cta-fade absolute inset-0 h-full w-full object-cover object-[60%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-wwd-bg via-wwd-bg/30 to-transparent" />
      </div>
      <div className={`${WRAP} relative grid py-16 md:min-h-[460px] md:grid-cols-[minmax(0,480px)_1fr] md:items-center lg:py-20`}>
        <div className="reveal-on-scroll">
          <SectionLabel>Ready to make a difference?</SectionLabel>
          <h2 id="cta-title" className="mt-3 text-[clamp(32px,3.6vw,50px)] font-semibold leading-[1.04] tracking-[-0.03em] text-wwd-title">Let’s talk about how we can work <span className="text-wwd-deep">together.</span></h2>
          <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-wwd-muted">Whether you’re a government, organisation or development partner, we’d love to hear from you.</p>
          <PillButton to="/contact" className="mt-7">Get in touch</PillButton>
        </div>
        <div className="relative mt-10 md:mt-0 md:self-end">
          <img src={ctaImg} alt="ADS consultant in conversation with a smiling community partner" loading="lazy" width={1600} height={912} className="cta-fade-mobile aspect-[4/3] w-full rounded-[18px] object-cover object-[70%_30%] md:hidden" />
          <div className="reveal-on-scroll absolute -bottom-4 right-3 flex max-w-[300px] items-center gap-4 rounded-[14px] border border-hero-white/60 bg-hero-white/80 p-4 shadow-[0_10px_30px_rgb(15_35_30/0.10)] backdrop-blur-md md:static md:ml-auto md:mb-2">
            <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-wwd-card text-wwd-deep"><Users className="size-6" strokeWidth={1.6} /></span>
            <p className="text-[14.5px] font-medium leading-[1.35] text-wwd-title">Stronger partnerships.<br />Greater impact.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
