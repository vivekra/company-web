import Link from "next/link";
import { Languages, MessageSquare, Mic, PhoneCall, ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { OpenMeera } from "@/components/meera/OpenMeera";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Meera AI Assistant",
  description: "Meera is Talentegra's AI assistant. Ask about programmes, modules, fees and admissions by chat or voice in English, Tamil and Hindi, and request a callback from admissions.",
  path: "/meera",
});

export default function MeeraPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/meera", label: "Meera AI Assistant" }]} eyebrow="Meera AI assistant" title="Meet Meera, Talentegra's AI assistant" intro="Ask Meera about programmes, the four modules, fees and admissions, by chat or by voice, in English, Tamil or Hindi.">
        <div className="mt-8 flex flex-wrap gap-3">
          <OpenMeera mode="chat" className="btn btn-accent"><MessageSquare size={17} aria-hidden /> Chat with Meera</OpenMeera>
          <OpenMeera mode="voice" className="btn btn-outline-light"><Mic size={17} aria-hidden /> Talk to Meera</OpenMeera>
        </div>
      </PageHero>
      <Section tone="bg">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MessageSquare, t: "Chat or voice", d: "Type your question or speak to Meera through your browser's microphone." },
            { icon: Languages, t: "Three languages", d: "English, தமிழ் (Tamil) and हिन्दी (Hindi). Choose before you start." },
            { icon: PhoneCall, t: "Callback requests", d: "Meera can pass your details to admissions, only after you agree." },
            { icon: ShieldCheck, t: "Always an AI", d: "Meera tells you she is an AI and never asks for payment details or passwords." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="card"><Icon size={22} className="text-brand" aria-hidden /><p className="mt-3 font-display text-[18px] font-bold">{t}</p><p className="mt-1 text-[15px] text-dim">{d}</p></div>
          ))}
        </div>
      </Section>
      <Section title="How Meera handles your information">
        <div className="prose-t">
          <ul>
            <li>Meera answers from Talentegra's published programme information. She does not invent fees, batch dates or job outcomes; those come from a counsellor.</li>
            <li>Conversations may be recorded and reviewed to improve answers. Recordings are stored privately and are only accessible to authorised Talentegra staff.</li>
            <li>If you ask for a callback, Meera asks for your name and a phone number or email, and asks for your agreement before sharing them with admissions.</li>
            <li>Never share passwords, OTPs or payment details with Meera. Payments are only made through a secure link from admissions.</li>
          </ul>
          <p>Read the <Link href="/privacy-policy">Privacy Policy</Link> for details, or <Link href="/contact">contact a person</Link> at any time.</p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
