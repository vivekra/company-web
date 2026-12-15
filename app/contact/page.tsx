import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Contact Admissions",
  description: "Contact Talentegra admissions: +91 99011 00221 (phone and WhatsApp), enquiry@talentegra.com, 23, Cholan Street, Mylarasu Nagar, Chrompet, Chennai - 600 044.",
  path: "/contact",
});

export default function Contact() {
  const items = [
    { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: SITE.phone, href: SITE.whatsappHref, ext: true },
    { icon: Mail, label: "Email", value: SITE.email, href: SITE.emailHref },
    { icon: MapPin, label: "Address", value: SITE.address.display, href: SITE.mapsHref, ext: true },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/contact", label: "Contact" }]} eyebrow="Contact" title="Contact admissions" intro="Call, message, email or visit us. Or send a message below and we'll reply, usually within one working day." />
      <Section tone="bg">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
          <ul className="space-y-4">
            {items.map(({ icon: Icon, label, value, href, ext }) => (
              <li key={label}>
                <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="card flex gap-4 transition hover:border-brand">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-text"><Icon size={20} aria-hidden /></span>
                  <span><span className="block text-[13px] font-semibold uppercase tracking-wider text-dim">{label}</span><span className="mt-0.5 block font-semibold">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="card md:p-8">
            <h2 className="font-display text-[24px] font-extrabold">Send a message</h2>
            <div className="mt-6"><LeadForm kind="contact" programmes={[]} /></div>
          </div>
        </div>
      </Section>
    </>
  );
}
