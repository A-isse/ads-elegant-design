import { ArrowRight, CheckCircle2, ChevronDown, Copy, Globe2, Mail, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { useSearch } from "@tanstack/react-router";
import { WRAP, SectionLabel } from "@/components/home/ui";
import heroImg from "@/assets/ads-contact-consultancy.jpg";
import coastImg from "@/assets/mogadishu-coast.jpg";

const EMAIL = "info@adsconstancy.com";
const MAP_URL = "https://www.google.com/maps/place/Mogadishu,+Somalia";

const field =
  "h-12 w-full rounded-[13px] border border-wwd-deep/12 bg-wwd-bg px-4 text-[14.5px] font-normal text-wwd-title outline-none transition-all duration-200 placeholder:text-wwd-muted/70 focus:border-wwd-green focus:ring-4 focus:ring-wwd-green/12";
const label = "grid gap-2 text-[13.5px] font-medium text-wwd-title";

function ContactHero() {
  return (
    <section data-header-theme="light" className="relative overflow-hidden bg-wwd-bg">
      <img
        src={heroImg}
        alt="ADS consultants in a thoughtful project conversation"
        width={1600}
        height={912}
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-[70%_30%] md:w-[72%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-wwd-bg via-wwd-bg/85 to-transparent md:via-wwd-bg/40" />
      <div className={`${WRAP} relative flex min-h-[440px] items-center pb-14 pt-[120px] lg:min-h-[520px]`}>
        <div className="max-w-[500px]">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="mt-4 text-[clamp(40px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-wwd-deep">
            Let’s start a conversation.
          </h1>
          <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-wwd-title/80">
            We’d love to hear from you. Whether you have a question, a project idea, or a partnership opportunity, our team is ready to engage.
          </p>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: typeof Mail; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-wwd-pale text-wwd-deep"><Icon className="size-5" strokeWidth={1.9} /></span>
      <div>
        <p className="text-[15px] font-semibold text-wwd-title">{title}</p>
        <div className="mt-1 text-[15px] leading-[1.55] text-wwd-title/75">{children}</div>
      </div>
    </div>
  );
}

const TYPES = ["Monitoring & verification", "Research & evaluation", "Advisory", "Partnership", "Other"];

function ContactForm() {
  const search = useSearch({ from: "/contact" });
  const initialType = search.type && TYPES.includes(search.type) ? search.type : "";
  const initialMsg = search.project ? `I'd like to discuss an assignment similar to ${search.project}.\n\n` : "";
  const [sent, setSent] = useState<null | { subject: string; body: string; ref: string }>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const d = new FormData(event.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    if (g("name").length > 100 || g("message").length > 2000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g("email"))) {
      setError("Please check your name, a valid email address, and a message under 2,000 characters.");
      return;
    }
    setError("");
    const ref = `ADS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const subject = `${g("type") || "Enquiry"} — ${g("organization") || g("name")} [${ref}]`;
    const body = `Name: ${g("name")}\nOrganization: ${g("organization")}\nEmail: ${g("email")}\nPhone: ${g("phone")}\nInquiry type: ${g("type")}\n\n${g("message")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent({ subject, body, ref });
  }

  async function copy() {
    if (!sent) return;
    await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${sent.subject}\n\n${sent.body}`);
    setCopied(true);
  }

  if (sent) {
    return (
      <div className="rounded-[20px] border border-wwd-deep/10 bg-wwd-card p-8 shadow-[0_18px_50px_-30px_rgb(0_60_40/0.25)] sm:p-10" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-wwd-pastel-section text-wwd-deep"><CheckCircle2 className="size-7" strokeWidth={1.8} /></span>
        <h2 className="mt-6 text-[24px] font-bold tracking-[-0.02em] text-wwd-title">Your message is ready.</h2>
        <p className="mt-3 text-[15px] leading-[1.65] text-wwd-title/75">We opened your email app with everything filled in — press send to reach <span className="font-semibold text-wwd-deep">{EMAIL}</span>.</p>
        <p className="mt-5 inline-flex rounded-full bg-wwd-pastel-section px-4 py-1.5 text-[13px] font-semibold text-wwd-deep">Reference {sent.ref}</p>
        <p className="mt-6 text-[14px] leading-[1.6] text-wwd-muted">No email app opened? Copy your message and paste it into any email service.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full bg-wwd-deep px-6 text-[14.5px] font-semibold text-hero-white transition-colors hover:bg-wwd-green-dark">
            <Copy className="size-4" /> {copied ? "Copied" : "Copy message"}
          </button>
          <button type="button" onClick={() => { setSent(null); setCopied(false); }} className="inline-flex h-11 items-center rounded-full border border-wwd-deep/20 px-6 text-[14.5px] font-semibold text-wwd-deep transition-colors hover:bg-wwd-pastel-section">
            Write another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[20px] border border-wwd-deep/10 bg-wwd-card p-6 shadow-[0_18px_50px_-30px_rgb(0_60_40/0.25)] sm:p-8">
      <h2 className="text-[21px] font-bold tracking-[-0.02em] text-wwd-title">Send us a message</h2>
      {search.project && <p className="mt-3 rounded-[12px] bg-wwd-pastel-section px-4 py-2.5 text-[13.5px] font-medium text-wwd-deep">Regarding: {search.project}</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className={label}>Full name *<input required maxLength={100} name="name" autoComplete="name" className={field} placeholder="Your full name" /></label>
        <label className={label}>Organization<input maxLength={120} name="organization" autoComplete="organization" className={field} placeholder="Your organization" /></label>
        <label className={label}>Email address *<input required maxLength={255} type="email" name="email" autoComplete="email" className={field} placeholder="your@email.com" /></label>
        <label className={label}>Phone number<input maxLength={30} type="tel" name="phone" autoComplete="tel" className={field} placeholder="Optional" /></label>
        <label className={`${label} sm:col-span-2`}>Inquiry type
          <span className="relative">
            <select name="type" defaultValue={initialType} className={`${field} appearance-none pr-10`}>
              <option value="" disabled>Select an option</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-wwd-muted" />
          </span>
        </label>
        <label className={`${label} sm:col-span-2`}>Message *<textarea required maxLength={2000} name="message" rows={4} defaultValue={initialMsg} className={`${field} h-auto py-3 leading-[1.6]`} placeholder="Tell us about your inquiry..." /></label>
      </div>
      {error && <p className="mt-4 text-[13.5px] font-medium text-destructive" role="alert">{error}</p>}
      <button type="submit" className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-wwd-deep text-[15px] font-semibold text-hero-white transition-colors duration-200 hover:bg-wwd-green-dark">
        Send message <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="mt-3 text-center text-[12.5px] leading-[1.5] text-wwd-muted">Sending opens your email app with your message filled in.</p>
    </form>
  );
}

function ContactMain() {
  return (
    <section data-header-theme="light" className="bg-wwd-bg py-16 lg:py-20">
      <div className={`${WRAP} grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
        <div>
          <SectionLabel>Get in touch</SectionLabel>
          <h2 className="mt-3 text-[clamp(30px,3vw,40px)] font-bold tracking-[-0.03em] text-wwd-title">How can we help?</h2>
          <p className="mt-4 max-w-[440px] text-[15.5px] leading-[1.65] text-wwd-title/75">
            Fill in the form and our team will get back to you as soon as possible.
          </p>
          <div className="mt-9 grid gap-7">
            <InfoRow icon={Mail} title="Email"><a href={`mailto:${EMAIL}`} className="hover:text-wwd-deep">{EMAIL}</a></InfoRow>
            <InfoRow icon={MapPin} title="Our Office">Mogadishu, Somalia</InfoRow>
            <InfoRow icon={Globe2} title="Operating Region">Somalia · Kenya · Ethiopia</InfoRow>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function LocationBand() {
  return (
    <section data-header-theme="dark" className="overflow-hidden bg-wwd-deep text-hero-white">
      <div className="grid items-center lg:grid-cols-2">
        <div className="mx-auto w-[calc(100%-40px)] py-14 sm:w-[calc(100%-80px)] lg:ml-[max(40px,calc((100vw-1320px)/2))] lg:mr-12 lg:w-auto lg:py-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-hero-white/75">Our location</p>
          <h2 className="mt-4 text-[clamp(28px,3vw,40px)] font-bold leading-[1.12] tracking-[-0.03em]">Based in Somalia, working across East Africa</h2>
          <p className="mt-4 max-w-[440px] text-[15.5px] leading-[1.65] text-hero-white/80">
            Our team is based in Mogadishu, with projects and partnerships across Somalia, Kenya and Ethiopia.
          </p>
          <a href={MAP_URL} target="_blank" rel="noreferrer" className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-hero-white/70 px-6 text-[14.5px] font-semibold transition-colors duration-200 hover:bg-hero-white hover:text-wwd-deep">
            View on map <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <img src={coastImg} alt="Mogadishu coastline and old port" loading="lazy" width={1408} height={912} className="h-[280px] w-full object-cover sm:h-[360px] lg:my-7 lg:h-[400px] lg:rounded-l-[18px]" />
      </div>
    </section>
  );
}

const faqs = [
  ["What types of projects does ADS work on?", "We deliver third-party monitoring and verification, research and evaluation, and advisory support — across development, humanitarian and public-sector programmes."],
  ["Do you work with international partners and donors?", "Yes. We work alongside donors, UN agencies, NGOs and government institutions, providing independent evidence they can act on."],
  ["How can we explore a potential collaboration?", `Send us a message using the form above or email ${EMAIL}. Share a little about your programme and we will follow up to discuss next steps.`],
] as const;

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section data-header-theme="light" className="bg-wwd-bg3 py-16 lg:py-20">
      <div className={WRAP}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>Common questions</SectionLabel>
            <h2 className="mt-3 text-[clamp(28px,3vw,40px)] font-bold tracking-[-0.03em] text-wwd-title">Frequently asked questions</h2>
          </div>
          <p className="max-w-[320px] text-[14.5px] leading-[1.6] text-wwd-title/70">If you don’t find what you’re looking for, feel free to send us a message directly.</p>
        </div>
        <div className="mt-8 grid gap-3">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="rounded-[14px] border border-wwd-deep/10 bg-wwd-bg">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15.5px] font-semibold text-wwd-title sm:px-6"
                >
                  {q}
                  <Plus className={`size-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <div id={`faq-${i}`} className={`grid transition-all duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden px-5 text-[15px] leading-[1.65] text-wwd-title/75 sm:px-6"><span className="block pb-5">{a}</span></p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactPageContent() {
  return (
    <>
      <ContactHero />
      <ContactMain />
      <LocationBand />
      <Faq />
    </>
  );
}
