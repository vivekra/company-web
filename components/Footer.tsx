import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { FOOTER_NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white/75">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo white />
          <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed">{SITE.positioning}. {SITE.tagline} Career-focused programmes in cloud, DevOps, Kubernetes, AI inference, infrastructure and software development.</p>
          <ul className="mt-6 space-y-3 text-[14.5px]">
            <li><a href={SITE.mapsHref} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white"><MapPin size={17} className="mt-0.5 shrink-0" aria-hidden />{SITE.address.display}</a></li>
            <li><a href={SITE.phoneHref} className="flex gap-2.5 hover:text-white"><Phone size={17} className="shrink-0" aria-hidden />{SITE.phone}</a></li>
            <li><a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white"><MessageCircle size={17} className="shrink-0" aria-hidden />WhatsApp {SITE.phone}</a></li>
            <li><a href={SITE.emailHref} className="flex gap-2.5 hover:text-white"><Mail size={17} className="shrink-0" aria-hidden />{SITE.email}</a></li>
          </ul>
        </div>
        {FOOTER_NAV.map((col) => (
          <div key={col.title}>
            <p className="font-display text-[15px] font-bold text-white">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {col.links.map((l) => (
                <li key={l.href}>{l.href.endsWith(".xml") ? <a href={l.href} className="hover:text-white">{l.label}</a> : <Link href={l.href} className="hover:text-white">{l.label}</Link>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <p>Talentegra does not guarantee employment. Programme details are confirmed during counselling.</p>
        </div>
      </div>
    </footer>
  );
}
