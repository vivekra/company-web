import { Building2, ClipboardList, Layers, Presentation } from "lucide-react";
import { getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Section } from "@/components/ui";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "Corporate Training",
  description: "Upskill your engineering team with Talentegra. Any programme, from DevOps and Kubernetes to AI inference, adapted for your organisation with the same four-module structure and a capstone on your use case.",
  path: "/corporate-training",
});

const STEPS = [
  { icon: ClipboardList, t: "Discovery", d: "We learn about your team's current skills, systems and goals." },
  { icon: Layers, t: "Programme design", d: "We adapt a programme's four modules to your stack and your schedule." },
  { icon: Building2, t: "Delivery", d: "Human trainers lead the sessions, with AI mentors supporting your team between them." },
  { icon: Presentation, t: "Capstone on your use case", d: "Teams finish with a capstone built around a real problem from your organisation." },
];

export default async function Corporate() {
  const programmes = await getProgrammes();
  return (
    <>
      <PageHero crumbs={[{ href: "/corporate-training", label: "Corporate Training" }]} eyebrow="Corporate training" title="Training for engineering teams" intro="Any Talentegra programme can be adapted for your organisation, keeping the four-module structure and ending with a capstone built on your own use case." />
      <Section tone="bg" title="How it works">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-text"><Icon size={21} aria-hidden /></span>
              <p className="mt-4 text-[13px] font-bold text-accent">Step {i + 1}</p>
              <p className="font-display text-[18px] font-bold">{t}</p>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Programmes available for teams">
        <ul className="grid gap-3 sm:grid-cols-2">
          {programmes.map((p) => <li key={p.slug} className="rounded-xl border border-line p-4"><a href={`/programmes/${p.slug}`} className="font-semibold hover:text-brand-text">{p.title}</a><p className="text-[14px] text-dim">{p.summary}</p></li>)}
        </ul>
      </Section>
      <Section id="enquiry" tone="bg" title="Send a corporate enquiry" intro="Tell us about your team and what you want them to be able to do. We'll reply with a proposed approach.">
        <div className="card max-w-3xl md:p-8"><LeadForm kind="corporate" programmes={programmes.map((p) => ({ slug: p.slug, title: p.title }))} /></div>
      </Section>
    </>
  );
}
