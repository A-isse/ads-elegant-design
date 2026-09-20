import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, PageTransition } from "@/components/site-shell";
import { offices } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({ head: () => ({ meta: [
  { title: "Contact ADS — Start a conversation" }, { name: "description", content: "Contact Alliance for Development Solutions about monitoring, research, evaluation, or advisory work." }, { property: "og:title", content: "Contact ADS — Start a conversation" }, { property: "og:description", content: "Connect with ADS across Mogadishu, Nairobi, Garowe, Hargeisa, and Kismayo." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
] }), component: ContactPage });

function ContactPage(){
  function prepareEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const organization = String(data.get("organization") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Consulting enquiry from ${organization || name}`);
    const body = encodeURIComponent(`Name: ${name}\nOrganization: ${organization}\n\n${message}`);
    window.location.href = `mailto:info@adsconstancy.com?subject=${subject}&body=${body}`;
  }
  return <PageTransition><PageHero eyebrow="Contact us" title="Let’s make the next move clearer." text="Tell us what you are trying to understand, verify, or improve. Our team will help identify the right way forward."/>
  <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10"><div className="space-y-4"><a href="mailto:info@adsconstancy.com" className="surface-card lift-card flex items-center gap-5 p-6"><span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><Mail className="size-5"/></span><div><p className="text-xs text-muted-foreground">Email us</p><p className="mt-1 text-sm font-bold">info@adsconstancy.com</p></div><ArrowUpRight className="ml-auto size-4"/></a><div className="surface-card p-6"><div className="flex items-center gap-5"><span className="grid size-12 place-items-center rounded-2xl bg-accent text-brand-blue"><MapPin className="size-5"/></span><div><p className="text-xs text-muted-foreground">Regional presence</p><p className="mt-1 text-sm font-bold">Horn of Africa</p></div></div><div className="mt-6 flex flex-wrap gap-2">{offices.map(o=><span className="rounded-full bg-muted px-3 py-2 text-xs font-semibold" key={o}>{o}</span>)}</div></div></div>
    <form className="surface-card p-6 sm:p-9" onSubmit={prepareEmail}><div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Name<input required name="name" className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/10" placeholder="Your name"/></label><label className="grid gap-2 text-sm font-semibold">Work email<input required name="email" type="email" className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/10" placeholder="name@organization.org"/></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">Organization<input name="organization" className="h-12 rounded-xl border border-input bg-background px-4 font-normal outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/10" placeholder="Organization name"/></label><label className="grid gap-2 text-sm font-semibold sm:col-span-2">How can we help?<textarea required name="message" className="min-h-36 resize-y rounded-xl border border-input bg-background p-4 font-normal outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/10" placeholder="Share a little about your assignment or challenge."/></label></div><Button type="submit" variant="brand" size="lg" className="mt-6 w-full sm:w-auto">Prepare email <ArrowUpRight/></Button><p className="mt-4 text-xs leading-5 text-muted-foreground">This opens your email app with the enquiry prepared for you.</p></form>
  </section>
</PageTransition>}