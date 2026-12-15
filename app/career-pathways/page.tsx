import Link from "next/link";
import { getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "Career Pathways",
  description: "The roles each Talentegra programme prepares you for, from DevOps Engineer and Cloud Engineer to AI Inference Engineer and Full-Stack Developer. Talentegra does not guarantee employment.",
  path: "/career-pathways",
});

export default async function CareerPathways() {
  const programmes = await getProgrammes();
  return (
    <>
      <PageHero crumbs={[{ href: "/career-pathways", label: "Career Pathways" }]} eyebrow="Career pathways" title="From programme to role" intro="Each programme builds the skills for a set of roles. Your capstone project and portfolio show employers what you can do." />
      <Section tone="bg">
        <p className="mb-8 rounded-xl border border-line bg-white p-4 text-[14.5px] text-dim"><strong className="text-ink">Our promise is honest guidance.</strong> Talentegra does not guarantee employment or salaries. The roles below are typical for the skills each programme builds.</p>
        <div className="grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.slug} id={p.slug} className="card scroll-mt-28">
              <h2 className="font-display text-[21px] font-extrabold"><Link href={`/programmes/${p.slug}`} className="hover:text-brand-text">{p.title}</Link></h2>
              <p className="mt-2 text-[15px] text-dim">{p.summary}</p>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-wider text-brand-text">Typical roles</p>
              <ul className="mt-2 flex flex-wrap gap-2">{p.careerRoles.map((r) => <li key={r} className="rounded-full bg-bg px-3 py-1.5 text-[14px]">{r}</li>)}</ul>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-wider text-brand-text">Skills you'll show</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[14.5px]">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
              <Link href={`/programmes/${p.slug}`} className="mt-5 inline-block font-semibold text-brand-text underline">View programme</Link>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Building your portfolio">
        <div className="prose-t">
          <p>Every programme ends with a capstone project that you design, build and present to a panel. Along with the practical work from each module, it gives you concrete evidence of your skills to discuss in interviews.</p>
          <p>Where a recognised certification exists, programmes are aligned to it, so you can sit the exam with the exam provider if you choose to.</p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
