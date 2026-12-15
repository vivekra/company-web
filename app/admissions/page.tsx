import { CalendarCheck, IndianRupee, MessageSquare, Phone } from "lucide-react";
import { getProgrammes } from "@/lib/data";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Admissions: Book a Free Consultation",
  description: "Book a free admissions consultation with Talentegra. Get a programme recommendation, the fee, the duration, the format and the next batch date. Fees range from ₹75,000 to ₹1,50,000.",
  path: "/admissions",
});

export default async function Admissions({ searchParams }: { searchParams: Promise<{ programme?: string }> }) {
  const [{ programme }, programmes] = await Promise.all([searchParams, getProgrammes()]);
  const selected = programmes.some((p) => p.slug === programme) ? programme : undefined;
  return (
    <>
      <PageHero crumbs={[{ href: "/admissions", label: "Admissions" }]} eyebrow="Admissions" title="Book a free consultation" intro="Talk to an admissions counsellor about your background and goals. We'll recommend a programme and share the fee, duration, format and next batch date." />
      <Section tone="bg">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="card md:p-8">
            <h2 className="font-display text-[24px] font-extrabold">Your details</h2>
            <p className="mt-1 text-[15px] text-dim">We usually reply within one working day.</p>
            <div className="mt-6"><LeadForm kind="consultation" programmes={programmes.map((p) => ({ slug: p.slug, title: p.title }))} defaultProgramme={selected} /></div>
          </div>
          <aside className="space-y-5">
            <div className="card">
              <p className="font-display text-[18px] font-bold">How admission works</p>
              <ol className="mt-4 space-y-4 text-[15px]">
                <li className="flex gap-3"><CalendarCheck size={20} className="shrink-0 text-brand" aria-hidden /><span><strong>1. Consultation.</strong> A counsellor discusses your goals and recommends a programme.</span></li>
                <li className="flex gap-3"><MessageSquare size={20} className="shrink-0 text-brand" aria-hidden /><span><strong>2. Confirmation.</strong> You receive the programme fee, schedule and batch details in writing.</span></li>
                <li className="flex gap-3"><IndianRupee size={20} className="shrink-0 text-brand" aria-hidden /><span><strong>3. Payment.</strong> Admissions sends a secure Razorpay or Ippopay payment link. We never take payment by QR code or chat.</span></li>
              </ol>
            </div>
            <div className="card">
              <p className="font-display text-[18px] font-bold">Fees</p>
              <p className="mt-2 text-[15px] text-dim">Programme fees range from {SITE.feeRange}, depending on the programme. Your counsellor confirms the exact fee.</p>
            </div>
            <div className="card">
              <p className="font-display text-[18px] font-bold">Prefer to call?</p>
              <p className="mt-2 text-[15px]"><a href={SITE.phoneHref} className="inline-flex items-center gap-2 font-semibold text-brand-text"><Phone size={16} aria-hidden />{SITE.phone}</a></p>
              <p className="mt-1 text-[15px]"><a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-text">Message us on WhatsApp</a></p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
