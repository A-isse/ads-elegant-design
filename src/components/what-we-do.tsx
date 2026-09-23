import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import monitoringImg from "@/assets/svc-monitoring.jpg";
import researchImg from "@/assets/svc-research.jpg";
import advisoryImg from "@/assets/svc-advisory.jpg";

type ServiceCardProps = { title: [string, string]; image: string; alt: string; position?: string; description: string; heightClass: string };

const cards: ServiceCardProps[] = [
  { title: ["Third-Party", "Monitoring"], image: monitoringImg, alt: "ADS field monitor reviewing data on a tablet above a green valley", position: "35% 30%", description: "Independent field monitoring that makes delivery accountable.", heightClass: "min-h-[400px] md:min-h-[400px]" },
  { title: ["Research, Surveys", "& Evaluation"], image: researchImg, alt: "Enumerator completing a household survey with community members under an acacia tree", position: "50% 40%", description: "Rigorous evidence for clearer decisions.", heightClass: "min-h-[400px] md:min-h-[440px] xl:min-h-[480px]" },
  { title: ["Business &", "Advisory"], image: advisoryImg, alt: "Senior community leader in an advisory conversation with an ADS consultant", position: "72% 25%", description: "Practical solutions that turn findings into action.", heightClass: "min-h-[400px] md:min-h-[480px] xl:min-h-[560px]" },
];

function ServiceCard({ title, image, alt, position, description, heightClass }: ServiceCardProps) {
  return (
    <Link to="/services" className={`wwd-card group relative flex h-full flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wwd-green ${heightClass}`}>
      <div className="wwd-photo-shadow relative flex-1">
        <div className="wwd-clip absolute inset-0 overflow-hidden rounded-t-[11px]">
          <img src={image} alt={alt} loading="lazy" width={1024} height={1024} style={{ objectPosition: position }} className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.015]" />
          <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/25 to-transparent" aria-hidden />
        </div>
        <h3 className="relative px-7 pt-8 text-[clamp(22px,1.8vw,28px)] font-semibold leading-[1.12] tracking-[-0.02em] text-hero-white [text-shadow:0_1px_10px_rgb(0_0_0/0.18)] sm:px-8">
          {title[0]}<br />{title[1]}
        </h3>
      </div>
      <div className="px-7 pb-8 pt-6 sm:px-8">
        <p className="max-w-[240px] text-[16px] leading-[1.45] text-wwd-muted">{description}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[15.5px] font-semibold text-wwd-green transition-colors duration-200 group-hover:text-wwd-green-dark">
          View service <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function WhatWeDoSection() {
  return (
    <section className="bg-wwd-bg" aria-labelledby="what-we-do-title">
      <div className="container-site section-pad">
        <div className="max-w-[640px] reveal-on-scroll">
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-wwd-green sm:text-[15px]">What we do</p>
          <h2 id="what-we-do-title" className="mt-4 heading-display text-[clamp(36px,4vw,60px)] text-wwd-title">
            Clarity in complex<br />environments.
          </h2>
          <p className="mt-5 max-w-[580px] text-[16px] leading-[1.55] text-wwd-muted sm:text-[17.5px]">
            We combine local knowledge and multidisciplinary expertise to deliver independent, evidence-based solutions for a more resilient tomorrow.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:mt-12 md:grid-cols-[0.95fr_1fr_1.08fr] md:items-end [&>div]:md:self-end md:gap-7">
          {cards.map((c, i) => <div key={c.title.join(" ")} className="reveal-on-scroll" style={{ ["--d" as string]: `${i * 80}ms` }}><ServiceCard {...c} /></div>)}
        </div>
      </div>
    </section>
  );
}
