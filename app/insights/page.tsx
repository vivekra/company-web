import Link from "next/link";
import { getArticles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, Pill, Section } from "@/components/ui";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "Insights",
  description: "Guides from Talentegra on learning design, cloud careers, DevOps, Kubernetes and open-source AI inference.",
  path: "/insights",
});

export default async function Insights() {
  const articles = await getArticles();
  return (
    <>
      <PageHero crumbs={[{ href: "/insights", label: "Insights" }]} eyebrow="Insights" title="Guides from the academy" intro="Practical writing on technology careers and how we teach." />
      <Section tone="bg">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article key={a.slug} className="card group relative transition hover:shadow-md">
              <Pill tone="muted">{a.tags[0]}</Pill>
              <h2 className="mt-3 font-display text-[20px] font-bold leading-snug group-hover:text-brand-text"><Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h2>
              <p className="mt-2 text-[15px] text-dim">{a.summary}</p>
              <p className="mt-4 text-[13px] text-dim"><time dateTime={a.published}>{new Date(a.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · {a.readingMinutes} min read</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
