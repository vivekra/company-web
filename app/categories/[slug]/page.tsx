import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const revalidate = 300;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = (await getCategories()).find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: `${c.name} programmes`, description: `${c.summary} Talentegra ${c.name} programmes in Chennai, each with four modules and a capstone project.`, path: `/categories/${c.slug}` });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [categories, programmes] = await Promise.all([getCategories(), getProgrammes()]);
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  const parent = c.parent ? categories.find((x) => x.slug === c.parent) : undefined;
  const kids = categories.filter((x) => x.parent === c.slug);
  const list = programmes.filter((p) => p.category === c.slug || kids.some((k) => k.slug === p.category));
  const crumbs = [{ href: "/programmes", label: "Programmes" }, ...(parent ? [{ href: `/categories/${parent.slug}`, label: parent.name }] : []), { href: `/categories/${c.slug}`, label: c.name }];

  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Field" title={`${c.name} programmes`} intro={c.summary}>
        {kids.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {kids.map((k) => <Link key={k.slug} href={`/categories/${k.slug}`} className="rounded-full border border-white/25 px-4 py-2 text-[14px] font-semibold hover:bg-white/10">{k.name}</Link>)}
          </div>
        )}
      </PageHero>
      <Section tone="bg">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProgrammeCard key={p.slug} p={p} category={categories.find((x) => x.slug === p.category)} />)}
        </div>
        {list.length === 0 && <p className="rounded-xl bg-white p-6 text-dim">New programmes in this field are being prepared. <Link href="/programmes" className="font-semibold text-brand-text underline">See all programmes</Link>.</p>}
        <div className="mt-10"><Link href="/programmes" className="btn btn-ghost">All programmes</Link></div>
      </Section>
      <CtaBand />
    </>
  );
}
