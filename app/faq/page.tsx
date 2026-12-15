import { AI } from "@/lib/assistant";
import { getFaqs } from "@/lib/data";
import { faqLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: `Answers about Talentegra programmes, the four-module structure, admissions, fees from ₹75,000 to ₹1,50,000, payment links, AI mentors, the ${AI} assistant and corporate training.`,
  path: "/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqs();
  const groups = [...new Set(faqs.map((f) => f.group))];
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHero crumbs={[{ href: "/faq", label: "FAQ" }]} eyebrow="FAQ" title="Frequently asked questions" intro={`Can't find your answer? Ask ${AI}, call +91 99011 00221 or book a free consultation.`} />
      <Section tone="bg">
        <div className="space-y-12">
          {groups.map((g) => (
            <section key={g} aria-labelledby={`g-${g}`}>
              <h2 id={`g-${g}`} className="font-display text-[24px] font-extrabold">{g}</h2>
              <div className="mt-5 space-y-3">
                {faqs.filter((f) => f.group === g).map((f) => (
                  <details key={f.q} className="rounded-xl border border-line bg-white p-5">
                    <summary className="cursor-pointer font-display text-[17px] font-bold">{f.q}</summary>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-dim">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
