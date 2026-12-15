import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, Clock, FileDown, IndianRupee, MonitorSmartphone, Info } from "lucide-react";
import { getCategories, getMentors, getProgrammes, nextBatchFor } from "@/lib/data";
import { feeLabel } from "@/lib/content";
import { SITE, absoluteUrl } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { ModuleAccordion } from "@/components/ModuleAccordion";
import { LeadForm } from "@/components/LeadForm";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { AiAvatar } from "@/components/AiAvatar";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, Pill, Section } from "@/components/ui";

export const revalidate = 300;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProgrammes()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await getProgrammes()).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: `${p.summary} Four modules from Foundations to a Capstone project. ${p.level} level. Talentegra, Chennai.`, path: `/programmes/${p.slug}`, keywords: p.keywords });
}

export default async function ProgrammePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [programmes, categories, mentors] = await Promise.all([getProgrammes(), getCategories(), getMentors()]);
  const p = programmes.find((x) => x.slug === slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category)!;
  const parent = cat.parent ? categories.find((c) => c.slug === cat.parent) : undefined;
  const batch = await nextBatchFor(p.slug);
  const myMentors = mentors.filter((x) => x.programmes.includes(p.slug));
  const related = programmes.filter((x) => x.slug !== p.slug && (x.category === p.category || categories.find((c) => c.slug === x.category)?.parent === (cat.parent ?? cat.slug))).slice(0, 3);
  const fill = related.length < 3 ? programmes.filter((x) => x.slug !== p.slug && !related.includes(x)).slice(0, 3 - related.length) : [];
  const options = programmes.map((x) => ({ slug: x.slug, title: x.title }));

  const faqs = [
    { q: `What will I learn in the ${p.title}?`, a: `${p.description} By the end you will be able to: ${p.outcomes.join("; ").toLowerCase()}.` },
    { q: `Who is the ${p.shortTitle} programme for?`, a: `${p.audience} The level is ${p.level.toLowerCase()}.` },
    { q: `How is the ${p.shortTitle} programme structured?`, a: `Four modules: ${p.modules.map((m) => `${m.position}. ${m.stage}: ${m.title}`).join("; ")}. The capstone is assessed by a panel.` },
    { q: `Does it prepare me for a certification?`, a: p.certification },
    { q: `How much does the ${p.shortTitle} programme cost?`, a: p.feeInr ? `The fee is ₹${p.feeInr.toLocaleString("en-IN")}. Payment is made through a secure link sent by admissions.` : `Talentegra programme fees range from ${SITE.feeRange}. The exact fee for this programme is shared during a free consultation.` },
  ];

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": absoluteUrl(`/programmes/${p.slug}#course`),
    name: p.title,
    description: p.description,
    url: absoluteUrl(`/programmes/${p.slug}`),
    provider: { "@type": "EducationalOrganization", "@id": absoluteUrl("/#organization"), name: SITE.name, sameAs: SITE.url },
    educationalLevel: p.level,
    audience: { "@type": "Audience", audienceType: p.audience },
    teaches: p.outcomes,
    about: cat.name,
    inLanguage: "en",
    numberOfCredits: undefined,
    syllabusSections: p.modules.map((m) => ({ "@type": "Syllabus", name: `Module ${m.position}: ${m.title}`, description: m.topics })),
    hasCourseInstance: batch ? [{ "@type": "CourseInstance", startDate: batch.startsOn, courseMode: batch.format ?? "Blended", location: { "@type": "Place", name: SITE.name, address: SITE.address.display } }] : undefined,
    offers: p.feeInr ? [{ "@type": "Offer", price: p.feeInr, priceCurrency: "INR", category: "Paid", url: absoluteUrl(`/programmes/${p.slug}`) }] : undefined,
  };

  return (
    <>
      <JsonLd data={[courseLd, faqLd(faqs)]} />
      <PageHero
        crumbs={[{ href: "/programmes", label: "Programmes" }, ...(parent ? [{ href: `/categories/${parent.slug}`, label: parent.name }] : []), { href: `/categories/${cat.slug}`, label: cat.name }, { href: `/programmes/${p.slug}`, label: p.shortTitle }]}
        eyebrow={cat.name}
        title={p.title}
        intro={p.summary}
      >
        <div className="mt-6 flex flex-wrap gap-2 text-[13px]">
          <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold">{p.level}</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold">4 modules + capstone</span>
          {p.curriculumStatus === "proposed" && <span className="rounded-full bg-accent/25 px-3 py-1.5 font-semibold">Curriculum reviewed by the trainer before each batch</span>}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/admissions?programme=${p.slug}`} className="btn btn-accent">Book a Free Consultation</Link>
          <Link href="#brochure" className="btn btn-outline-light"><FileDown size={17} aria-hidden /> Request Brochure</Link>
        </div>
      </PageHero>

      <div className="bg-bg">
        <div className="container grid gap-10 py-14 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 space-y-14">
            <section aria-labelledby="overview">
              <h2 id="overview" className="font-display text-[28px] font-extrabold">Programme overview</h2>
              <p className="mt-4 text-[17px] leading-relaxed">{p.description}</p>
              <div className="mt-6 rounded-2xl border border-line bg-white p-6">
                <p className="font-display font-bold">Who it's for</p>
                <p className="mt-1 text-[15.5px] text-dim">{p.audience}</p>
              </div>
            </section>

            <section aria-labelledby="modules">
              <p className="eyebrow text-accent">Curriculum</p>
              <h2 id="modules" className="mt-2 font-display text-[28px] font-extrabold">The four modules</h2>
              <p className="mt-3 text-[15.5px] text-dim">Each module combines topics, hands-on practical work and named tools. The trainer reviews the curriculum before each batch so tools and exam codes stay current.</p>
              <div className="mt-6"><ModuleAccordion modules={p.modules} /></div>
              {p.labNote && <p className="mt-4 flex gap-2 rounded-xl bg-brand-soft p-4 text-[14.5px] text-brand-text"><Info size={18} className="mt-0.5 shrink-0" aria-hidden /> {p.labNote}</p>}
            </section>

            <section aria-labelledby="outcomes">
              <h2 id="outcomes" className="font-display text-[28px] font-extrabold">What you'll be able to do</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {p.outcomes.map((o) => <li key={o} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15.5px]"><CheckCircle2 size={20} className="shrink-0 text-brand" aria-hidden />{o}</li>)}
              </ul>
              <div className="mt-6 rounded-2xl border border-line bg-white p-6">
                <p className="font-display font-bold">Certification alignment</p>
                <p className="mt-1 text-[15.5px] text-dim">{p.certification}</p>
              </div>
            </section>

            {myMentors.length > 0 && (
              <section aria-labelledby="mentors">
                <h2 id="mentors" className="font-display text-[28px] font-extrabold">Your AI mentor</h2>
                <div className="mt-5 space-y-4">
                  {myMentors.map((x, i) => (
                    <div key={x.slug} className="flex gap-4 rounded-2xl border border-line bg-white p-6">
                      <AiAvatar hue={i + 1} />
                      <div>
                        <Pill>AI mentor</Pill>
                        <p className="mt-2 font-display text-[18px] font-bold">{x.name}</p>
                        <p className="mt-1 text-[15px] text-dim">{x.bio}</p>
                        <p className="mt-2 text-[13px] font-semibold text-dim">Trained and supervised by a Talentegra human trainer</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/mentors" className="mt-4 inline-block font-semibold text-brand-text underline">How AI mentors work</Link>
              </section>
            )}

            <section aria-labelledby="careers">
              <h2 id="careers" className="font-display text-[28px] font-extrabold">Career pathways</h2>
              <div className="mt-5 flex flex-wrap gap-2">{p.careerRoles.map((r) => <span key={r} className="rounded-full border border-line bg-white px-4 py-2 text-[14.5px] font-medium">{r}</span>)}</div>
              <p className="mt-4 text-[13.5px] text-dim">Typical roles for these skills. Talentegra does not guarantee employment. <Link href={`/career-pathways#${p.slug}`} className="underline">More on career pathways</Link>.</p>
            </section>

            <section aria-labelledby="faq">
              <h2 id="faq" className="font-display text-[28px] font-extrabold">Questions about this programme</h2>
              <div className="mt-5 space-y-3">
                {faqs.map((f) => (
                  <details key={f.q} className="rounded-xl border border-line bg-white p-5">
                    <summary className="cursor-pointer font-display text-[16.5px] font-bold">{f.q}</summary>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-dim">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section id="brochure" aria-labelledby="brochure-h" className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 md:p-8">
              <p className="eyebrow text-accent">Brochure</p>
              <h2 id="brochure-h" className="mt-2 font-display text-[26px] font-extrabold">Request the {p.shortTitle} brochure</h2>
              <p className="mt-2 text-[15.5px] text-dim">We'll send the programme brochure and an admissions counsellor will be in touch to answer questions.</p>
              <div className="mt-6"><LeadForm kind="brochure" programmes={options} defaultProgramme={p.slug} /></div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Programme details and consultation">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <ul className="space-y-3 text-[15px]">
                <li className="flex items-center gap-3"><IndianRupee size={18} className="text-brand" aria-hidden /><span><span className="text-dim">Fee: </span><strong>{feeLabel(p)}</strong></span></li>
                <li className="flex items-center gap-3"><Clock size={18} className="text-brand" aria-hidden /><span><span className="text-dim">Duration: </span><strong>{p.duration ?? "Shared during counselling"}</strong></span></li>
                <li className="flex items-center gap-3"><MonitorSmartphone size={18} className="text-brand" aria-hidden /><span><span className="text-dim">Format: </span><strong>{p.formats.length ? p.formats.join(", ") : "Shared during counselling"}</strong></span></li>
                <li className="flex items-center gap-3"><CalendarDays size={18} className="text-brand" aria-hidden /><span><span className="text-dim">Next batch: </span><strong>{batch ? new Date(batch.startsOn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "On request"}</strong></span></li>
              </ul>
              <hr className="my-5 border-line" />
              <p className="font-display text-[18px] font-bold">Book a free consultation</p>
              <p className="mt-1 text-[14px] text-dim">Get the fee, duration and next batch date for this programme.</p>
              <div className="mt-4"><LeadForm kind="consultation" programmes={options} defaultProgramme={p.slug} compact /></div>
            </div>
          </aside>
        </div>
      </div>

      <Section title="Related programmes">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...related, ...fill].map((x) => <ProgrammeCard key={x.slug} p={x} category={categories.find((c) => c.slug === x.category)} />)}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
