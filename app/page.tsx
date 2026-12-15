import { AI } from "@/lib/assistant";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Bot, Building2, FlaskConical, GraduationCap, Layers, MessageSquare, Mic, ShieldCheck, Users } from "lucide-react";
import { getArticles, getCategories, getFaqs, getMentors, getProgrammes } from "@/lib/data";
import { STAGES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { AiAvatar } from "@/components/AiAvatar";
import { CtaBand, Pill, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { OpenMeera } from "@/components/meera/OpenMeera";

export const revalidate = 300;

export const metadata = {
  ...pageMeta({
    title: `${SITE.positioning} in Chennai`,
    description: SITE.description,
    path: "/",
    keywords: ["technology academy Chennai", "DevOps training Chennai", "AWS training", "Kubernetes course", "AI inference course", "Azure training", "Linux RHCSA training", "full stack course"],
  }),
  title: { absolute: `${SITE.name} | ${SITE.positioning} in Chennai: ${SITE.tagline}` },
};

const STAGE_TEXT = [
  "Core concepts and tools, with short practical checks so everyone starts from the same base.",
  "The everyday work of the role, practised on realistic projects.",
  "Production concerns: reliability, security, cost and troubleshooting, often by breaking things on purpose.",
  "One project you design, build and defend in front of a panel. It becomes the centre of your portfolio.",
];

export default async function Home() {
  const [programmes, categories, mentors, articles, faqs] = await Promise.all([getProgrammes(), getCategories(), getMentors(), getArticles(), getFaqs()]);
  const flagship = programmes.filter((p) => p.flagship).slice(0, 3);
  const cat = (slug: string) => categories.find((c) => c.slug === slug);
  const topLevel = categories.filter((c) => !c.parent);
  const homeFaqs = faqs.slice(0, 6);

  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] rounded-full bg-brand/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-56 left-1/3 h-[420px] w-[420px] rounded-full bg-accent/15 blur-3xl" />
        <div className="container relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-[#9fb0ec]">{SITE.positioning} · Chennai</p>
            <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.05] md:text-[64px]">Launch. Explore. <span className="text-[#ff5a66]">Learn.</span></h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/80 md:text-[20px]">
              Career-focused programmes in DevOps, cloud, Kubernetes, open-source AI, infrastructure and software development. Every programme runs on the same four modules and ends with a capstone you present to a panel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/programmes" className="btn btn-accent">Explore Programmes <ArrowRight size={17} aria-hidden /></Link>
              <Link href="/admissions" className="btn btn-outline-light">Book a Free Consultation</Link>
            </div>
            <p className="mt-6 text-[14px] text-white/60">Talk to us: <a href={SITE.phoneHref} className="underline hover:text-white">{SITE.phone}</a> · <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">WhatsApp</a></p>
          </div>
          <ol className="space-y-3" aria-label="The four modules of every programme">
            {STAGES.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-[18px] font-extrabold ${i === 3 ? "bg-accent" : "bg-brand"}`}>0{i + 1}</span>
                <span>
                  <span className="block font-display text-[17px] font-bold">{s}</span>
                  <span className="block text-[14px] text-white/65">{STAGE_TEXT[i].split(".")[0]}.</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-line bg-white">
        <div className="container grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, t: "One clear structure", d: "Four modules in every programme, so you always know what's next." },
            { icon: FlaskConical, t: "Hands-on by design", d: "Each module has practical work with the tools engineers use today." },
            { icon: Bot, t: "AI mentors, human-led", d: "AI mentors support you between sessions; human trainers lead and assess." },
            { icon: ShieldCheck, t: "Honest guidance", d: "No job guarantees, no fake urgency. Just a clear plan for your skills." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-text"><Icon size={21} aria-hidden /></span>
              <div><p className="font-display font-bold">{t}</p><p className="mt-1 text-[14.5px] text-dim">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship programmes */}
      <Section eyebrow="Flagship programmes" title="Start with our most requested programmes" intro="Each one takes you from foundations to a capstone project in four modules." tone="bg">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {flagship.map((p) => <ProgrammeCard key={p.slug} p={p} category={cat(p.category)} />)}
        </div>
        <div className="mt-10 flex justify-center"><Link href="/programmes" className="btn btn-ghost">View all {programmes.length} programmes <ArrowRight size={17} aria-hidden /></Link></div>
      </Section>

      {/* Categories */}
      <Section eyebrow="Explore by field" title="Programmes across seven technology fields">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topLevel.map((c) => {
            const kids = categories.filter((k) => k.parent === c.slug);
            const count = programmes.filter((p) => p.category === c.slug || kids.some((k) => k.slug === p.category)).length;
            return (
              <Link key={c.slug} href={`/categories/${c.slug}`} className="card group transition hover:border-brand hover:shadow-md">
                <p className="font-display text-[18px] font-bold group-hover:text-brand-text">{c.name}</p>
                <p className="mt-2 text-[14.5px] text-dim">{c.summary}</p>
                {kids.length > 0 && <p className="mt-3 text-[13px] font-semibold text-brand-text">{kids.map((k) => k.name).join(" · ")}</p>}
                <p className="mt-3 text-[13px] text-dim">{count} programme{count === 1 ? "" : "s"}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Four modules */}
      <Section eyebrow="How every programme works" title="Four modules. One capstone. Every programme." tone="navy" intro="The same arc in every subject makes it easy to compare programmes and to know what is expected of you at each stage.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl font-display text-[18px] font-extrabold ${i === 3 ? "bg-accent" : "bg-brand"}`}>0{i + 1}</span>
              <p className="mt-5 font-display text-[19px] font-bold">{s}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{STAGE_TEXT[i]}</p>
            </div>
          ))}
        </div>
        <Link href="/learning-experience" className="mt-10 inline-flex items-center gap-1.5 font-semibold text-[#c7d0f3] hover:text-white">See the full learning experience <ArrowRight size={17} aria-hidden /></Link>
      </Section>

      {/* AI mentors */}
      <Section eyebrow="AI mentors" title="AI mentors, trained and supervised by human trainers" intro="Every Talentegra AI mentor is clearly labelled as AI. It helps you between sessions with explanations, lab guidance and practice questions, while your human trainer leads teaching and assessment.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mentors.slice(0, 3).map((x, i) => (
            <div key={x.slug} className="card flex gap-4">
              <AiAvatar hue={i} size={64} />
              <div>
                <Pill>AI mentor</Pill>
                <p className="mt-2 font-display text-[17px] font-bold">{x.name}</p>
                <p className="text-[14px] text-dim">{x.focus}</p>
                <p className="mt-2 text-[13px] text-dim">Trained and supervised by a Talentegra human trainer</p>
              </div>
            </div>
          ))}
        </div>
        <Link href="/mentors" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-text">Meet all AI mentors <ArrowRight size={17} aria-hidden /></Link>
      </Section>

      {/* Meera */}
      <Section tone="bg">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-accent">{AI} AI assistant</p>
            <h2 className="mt-2 font-display text-[28px] font-extrabold md:text-[38px]">Questions? Ask {AI} by chat or voice.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-dim">{AI} is Talentegra's AI assistant, answering questions about programmes, modules and admissions in English, Tamil and Hindi, and can arrange a callback from our admissions team.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <OpenMeera mode="chat" className="btn btn-primary"><MessageSquare size={17} aria-hidden /> Chat with {AI}</OpenMeera>
              <OpenMeera mode="voice" className="btn btn-ghost"><Mic size={17} aria-hidden /> Talk to {AI}</OpenMeera>
            </div>
            <Link href="/ai-assistant" className="mt-4 inline-block text-[14px] font-semibold text-brand-text underline">How {AI} works and handles your data</Link>
          </div>
          <div className="card space-y-3 bg-white" aria-hidden>
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl bg-brand px-4 py-2 text-[14.5px] text-white">I'm a Linux admin. Which programme should I look at?</p>
            <p className="w-fit max-w-[85%] rounded-2xl bg-bg px-4 py-2 text-[14.5px]">With Linux experience, the Kubernetes and Cloud-Native Platform Engineering programme or DevOps Engineering are natural next steps. Would you like the module details, or shall I arrange a callback?</p>
            <p className="text-[12px] text-dim">Example conversation. {AI} is an AI assistant.</p>
          </div>
        </div>
      </Section>

      {/* Careers */}
      <Section eyebrow="Career pathways" title="Built around the roles you want next">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.slice(0, 8).map((p) => (
            <Link key={p.slug} href={`/career-pathways#${p.slug}`} className="rounded-xl border border-line p-4 transition hover:border-brand">
              <p className="text-[13px] font-semibold text-brand-text">{p.shortTitle}</p>
              <p className="mt-1 text-[14.5px]">{p.careerRoles.slice(0, 2).join(", ")}</p>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-[13.5px] text-dim">Talentegra does not guarantee employment. Roles listed are typical for the skills each programme builds.</p>
      </Section>

      {/* Corporate */}
      <Section tone="bg">
        <div className="grid gap-8 rounded-2xl border border-line bg-white p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-text"><Building2 size={26} aria-hidden /></span>
          <div>
            <h2 className="font-display text-[24px] font-extrabold md:text-[28px]">Training a team?</h2>
            <p className="mt-2 text-[16px] text-dim">Any programme can be adapted for your organisation, keeping the four-module structure and a capstone built on your own use case.</p>
          </div>
          <Link href="/corporate-training" className="btn btn-primary">Corporate Training <ArrowRight size={17} aria-hidden /></Link>
        </div>
      </Section>

      {/* Insights */}
      <Section eyebrow="Insights" title="Guides from the academy">
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="card group transition hover:shadow-md">
              <Pill tone="muted">{a.tags[0]}</Pill>
              <p className="mt-3 font-display text-[18px] font-bold leading-snug group-hover:text-brand-text">{a.title}</p>
              <p className="mt-2 text-[14.5px] text-dim">{a.summary}</p>
              <p className="mt-4 text-[13px] text-dim">{a.readingMinutes} min read</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* FAQ for answer engines */}
      <Section eyebrow="Quick answers" title="Frequently asked questions" tone="bg">
        <div className="grid gap-4 md:grid-cols-2">
          {homeFaqs.map((f) => (
            <div key={f.q} className="card">
              <h3 className="font-display text-[17px] font-bold">{f.q}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-dim">{f.a}</p>
            </div>
          ))}
        </div>
        <Link href="/faq" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand-text">All questions <ArrowRight size={17} aria-hidden /></Link>
      </Section>

      <section className="bg-white">
        <div className="container grid gap-6 py-12 sm:grid-cols-3">
          {[
            { icon: GraduationCap, t: "Eight programmes", d: "From full-stack development to AI inference engineering." },
            { icon: Users, t: "Free consultation", d: "Fee, duration, format and next batch date, explained one to one." },
            { icon: BadgeCheck, t: "Certification-aligned", d: "Where a recognised exam exists, modules are aligned to it." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-3"><Icon size={22} className="mt-0.5 shrink-0 text-accent" aria-hidden /><div><p className="font-display font-bold">{t}</p><p className="text-[14.5px] text-dim">{d}</p></div></div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
