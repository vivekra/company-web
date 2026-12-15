import { AI } from "@/lib/assistant";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, FileDown } from "lucide-react";
import { getProgrammes } from "@/lib/data";
import { currentBrochure } from "@/lib/brochures";
import { SITE } from "@/lib/site";
import { OpenMeera } from "@/components/meera/OpenMeera";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: true } };

const COPY: Record<string, { title: string; text: string }> = {
  consultation: { title: "Your consultation request is in", text: "An admissions counsellor will contact you, usually within one working day, to arrange your free consultation." },
  brochure: { title: "Thanks for requesting the brochure", text: "The admissions team will share the brochure and follow up to answer any questions." },
  corporate: { title: "Thanks for your corporate enquiry", text: "Our team will review your requirements and reply with a proposed approach." },
  contact: { title: "Thanks for your message", text: "We'll get back to you, usually within one working day." },
};

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ type?: string; programme?: string; unavailable?: string }> }) {
  const { type = "contact", programme, unavailable } = await searchParams;
  const c = COPY[type] ?? COPY.contact;
  const p = programme ? (await getProgrammes()).find((x) => x.slug === programme) : undefined;
  const brochure = type === "brochure" && p && !unavailable ? await currentBrochure(p.slug) : null;
  return (
    <section className="bg-bg py-20">
      <div className="container max-w-2xl text-center">
        <CheckCircle2 size={56} className="mx-auto text-brand" aria-hidden />
        <h1 className="mt-5 font-display text-[34px] font-extrabold md:text-[42px]">{c.title}</h1>
        <p className="mt-4 text-[17px] text-dim">{c.text}</p>
        {p && <p className="mt-2 text-[15px] text-dim">Programme: <Link href={`/programmes/${p.slug}`} className="font-semibold text-brand-text underline">{p.title}</Link></p>}
        {brochure && <a href={`/api/brochure/${p!.slug}`} className="btn btn-primary mt-6"><FileDown size={17} aria-hidden /> Download the brochure (PDF)</a>}
        <p className="mt-6 text-[15px]">Need us sooner? Call <a href={SITE.phoneHref} className="font-semibold text-brand-text">{SITE.phone}</a> or email <a href={SITE.emailHref} className="font-semibold text-brand-text">{SITE.email}</a>.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/programmes" className="btn btn-ghost">Explore programmes</Link>
          <OpenMeera mode="chat" className="btn btn-ghost">Ask {AI} a question</OpenMeera>
          <Link href="/" className="btn btn-primary">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
