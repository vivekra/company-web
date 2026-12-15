import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const revalidate = 300;
export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = (await getArticles()).find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.title, description: a.summary, path: `/insights/${a.slug}`, type: "article" }) : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const articles = await getArticles();
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, datePublished: a.published, dateModified: a.published, author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: { "@id": absoluteUrl("/#organization") }, mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`) }} />
      <PageHero crumbs={[{ href: "/insights", label: "Insights" }, { href: `/insights/${a.slug}`, label: a.title }]} eyebrow={a.tags[0]} title={a.title} intro={a.summary}>
        <p className="mt-5 text-[14px] text-white/60">By the Talentegra academy team · <time dateTime={a.published}>{new Date(a.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · {a.readingMinutes} min read</p>
      </PageHero>
      <Section>
        <article className="prose-t">
          {a.body.map((b, i) => (
            <div key={i}>
              {b.heading && <h2>{b.heading}</h2>}
              {b.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </div>
          ))}
          <p><Link href="/programmes">Explore Talentegra programmes</Link> or <Link href="/admissions">book a free consultation</Link>.</p>
        </article>
      </Section>
      <Section tone="bg" title="More insights">
        <div className="grid gap-6 md:grid-cols-2">
          {more.map((x) => <Link key={x.slug} href={`/insights/${x.slug}`} className="card hover:shadow-md"><p className="font-display text-[18px] font-bold">{x.title}</p><p className="mt-2 text-[15px] text-dim">{x.summary}</p></Link>)}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
