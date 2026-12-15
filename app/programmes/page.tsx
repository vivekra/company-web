import { Suspense } from "react";
import { getCategories, getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { ProgrammeExplorer } from "@/components/ProgrammeExplorer";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ProgrammeCard } from "@/components/ProgrammeCard";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "Programmes",
  description: "Eight career-focused technology programmes: DevOps, AWS, Azure, Kubernetes, open-source AI inference, Linux and data centre, virtualisation and full-stack development. Each has four modules and a capstone.",
  path: "/programmes",
});

export default async function ProgrammesPage() {
  const [programmes, categories] = await Promise.all([getProgrammes(), getCategories()]);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Talentegra programmes", itemListElement: programmes.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/programmes/${p.slug}`), name: p.title })) }} />
      <PageHero crumbs={[{ href: "/programmes", label: "Programmes" }]} eyebrow="Programmes" title="Find your programme" intro="Eight programmes across seven technology fields. Every one has four modules, Foundations to Capstone, and fees are shared during a free consultation." />
      <Section tone="bg">
        <Suspense fallback={<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{programmes.map((p) => <ProgrammeCard key={p.slug} p={p} category={categories.find((c) => c.slug === p.category)} />)}</div>}>
          <ProgrammeExplorer programmes={programmes} categories={categories} />
        </Suspense>
      </Section>
      <CtaBand title="Not sure which programme fits?" text="Tell us about your background and goals, and a counsellor will recommend a programme." />
    </>
  );
}
