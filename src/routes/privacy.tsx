import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/site-shell";

export const Route = createFileRoute("/privacy")({ head: () => ({ meta: [
  { title: "Privacy Policy — ADSSOMALIA" }, { name: "description", content: "How Alliance for Development Solutions handles personal information submitted through its website." }, { property: "og:title", content: "Privacy Policy — ADSSOMALIA" }, { property: "og:description", content: "How ADS handles personal information submitted through this website." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
] }), component: PrivacyPage });

const sections = [
  ["Information we collect", "We may receive information you choose to provide when contacting us, such as your name, work email, organization, and the details of your enquiry. Basic technical information may also be collected to maintain site security and understand general usage."],
  ["How we use information", "We use submitted information to respond to enquiries, assess potential assignments, maintain professional correspondence, improve our services, and protect the website from misuse."],
  ["Sharing and disclosure", "ADS does not sell personal information. Information may be shared only with trusted service providers supporting our operations, when necessary to respond to your request, or where required by law."],
  ["Retention and security", "We retain personal information only for as long as reasonably needed for the purpose it was collected and apply proportionate safeguards against unauthorized access, loss, or misuse."],
  ["Your choices", "You may ask us to access, correct, or delete personal information you have provided, subject to legal and operational requirements."],
  ["Contact", "For privacy questions or requests, contact info@adsconstancy.com."],
] as const;

function PrivacyPage(){return <PageTransition><PageHero eyebrow="Privacy policy" title="Clear, respectful data practices." text="This notice explains how Alliance for Development Solutions handles information shared through this website." aside={<p className="mt-5 text-[13px] font-semibold text-muted-foreground">Effective September 2026</p>}/><section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8"><div className="surface-card divide-y divide-border px-6 sm:px-10">{sections.map(([title,text],i)=><section className="grid gap-4 py-8 sm:grid-cols-[44px_1fr]" key={title}><span className="text-[13px] font-bold text-primary">0{i+1}</span><div><h2 className="text-[21px] font-bold tracking-[-0.025em]">{title}</h2><p className="mt-3 text-[15px] leading-7 text-muted-foreground">{text}</p></div></section>)}</div></section></PageTransition>}