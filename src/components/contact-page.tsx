import { ArrowRight, Clock, Mail, MapPin, Globe2 } from "lucide-react";
import { useState } from "react";
import { WRAP, SectionLabel } from "@/components/home/ui";
import { offices } from "@/lib/site-data";
import ctaImg from "@/assets/cta-partnership.jpg";

const EMAIL = "info@adsconstancy.com";

const field =
  "h-12 w-full rounded-[13px] border border-wwd-deep/12 bg-wwd-bg px-4 text-[15px] font-normal text-wwd-title outline-none transition-all duration-200 placeholder:text-wwd-muted/70 focus:border-wwd-green focus:ring-4 focus:ring-wwd-green/12";

function ContactHero() {
  return (
    <section className="bg-wwd-bg pt-[104px] lg:pt-[120px]">
      <div className={`${WRAP} grid items-end gap-10 pb-12 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-16 lg:pt-14`}>
        <div>
          <SectionLabel>Contact</SectionLabel>
          <h1 className="mt-4 text-[clamp(40px,4.6vw,66px)] font-extrabold leading-[1.02] tracking-[-0.032em] text-wwd-title">
            Let’s start a
            <br />
            conversation.
          </h1>
          <p className="mt-5 max-w-[500px] text-[16.5px] leading-[1.65] text-wwd-muted">
            Tell us what you are trying to understand, verify or improve. Our team will help identify a practical way forward.
          </p>
        </div>
        <div className="overflow-hidden rounded-[22px]">
          <img src={ctaImg} alt="ADS consultant in conversation with a community member" className="h-[240px] w-full object-cover object-[65%_30%] lg:h-[320px]" />
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const body = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-wwd-pale text-wwd-deep"><Icon className="size-5" strokeWidth={1.8} /></span>
      <span>
        <span className="block text-[12px] font-semibold uppercase tracking-[0.16em] text-wwd-muted">{label}</span>
        <span className="mt-1 block text-[15.5px] font-semibold text-wwd-title">{value}</span>
      </span>
    </>
  );
  return href
    ? <a href={href} className="flex items-center gap-4 rounded-[16px] p-4 transition-colors duration-200 hover:bg-wwd-pale/60">{body}</a>
    : <div className="flex items-center gap-4 p-4">{body}</div>;
}

function ContactMain() {
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    const subject = encodeURIComponent(`Enquiry from ${get("organization") || get("name")}`);
    const body = encodeURIComponent(
      `Name: ${get("name")}\nOrganization: ${get("organization")}\nEmail: ${get("email")}\nPhone: ${get("phone")}\n\n${get("message")}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="bg-wwd-bg3 py-14 lg:py-20">
      <div className={`${WRAP} grid gap-8 lg:grid-cols-[0.82fr_1.18fr]`}>
        <div className="soft-card h-fit p-5 sm:p-7">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-wwd-title">Reach the team</h2>
          <div className="mt-4 grid">
            <InfoRow icon={Mail} label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
            <InfoRow icon={MapPin} label="Head office" value="Mogadishu, Somalia" />
            <InfoRow icon={Globe2} label="Operating region" value="Somalia · Kenya · Ethiopia" />
            <InfoRow icon={Clock} label="Office hours" value="Sunday – Thursday" />
          </div>
          <div className="mt-5 border-t border-wwd-deep/10 pt-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-wwd-muted">Our offices</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {offices.map((o) => <span key={o} className="rounded-full bg-wwd-pale px-3.5 py-1.5 text-[13px] font-semibold text-wwd-deep">{o}</span>)}
            </div>
          </div>
        </div>

        <form className="soft-card p-6 sm:p-9" onSubmit={submit}>
          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-wwd-title">Send us a message</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-[14px] font-semibold text-wwd-title">Name<input required name="name" className={field} placeholder="Your name" /></label>
            <label className="grid gap-2 text-[14px] font-semibold text-wwd-title">Organization<input name="organization" className={field} placeholder="Your organization" /></label>
            <label className="grid gap-2 text-[14px] font-semibold text-wwd-title">Email<input required type="email" name="email" className={field} placeholder="name@organization.org" /></label>
            <label className="grid gap-2 text-[14px] font-semibold text-wwd-title">Phone <span className="font-normal text-wwd-muted">(optional)</span><input name="phone" className={field} placeholder="+252 ..." /></label>
            <label className="grid gap-2 text-[14px] font-semibold text-wwd-title sm:col-span-2">Message<textarea required name="message" rows={5} className={`${field} h-auto py-3 leading-[1.6]`} placeholder="How can we help?" /></label>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-wwd-deep px-6 text-[14.5px] font-bold text-hero-white transition-colors duration-200 hover:bg-wwd-green-dark">
              Send message <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-[13px] leading-[1.5] text-wwd-muted" role="status">
              {sent ? `Your message is ready in your email app — send it to reach us at ${EMAIL}.` : `Messages are delivered straight to ${EMAIL}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export function ContactPageContent() {
  return (
    <>
      <ContactHero />
      <ContactMain />
    </>
  );
}
