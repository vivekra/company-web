import { getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Request a Brochure",
  description: "Request a Talentegra programme brochure with the full four-module curriculum, practical work and tools.",
  path: "/brochure",
});

export default async function Brochure({ searchParams }: { searchParams: Promise<{ programme?: string }> }) {
  const [{ programme }, programmes] = await Promise.all([searchParams, getProgrammes()]);
  const selected = programmes.some((p) => p.slug === programme) ? programme : undefined;
  return (
    <>
      <PageHero crumbs={[{ href: "/brochure", label: "Request a Brochure" }]} eyebrow="Brochure" title="Request a programme brochure" intro="Choose a programme and we'll share its brochure. An admissions counsellor will follow up to answer your questions." />
      <Section tone="bg">
        <div className="card max-w-3xl md:p-8"><LeadForm kind="brochure" programmes={programmes.map((p) => ({ slug: p.slug, title: p.title }))} defaultProgramme={selected} /></div>
      </Section>
    </>
  );
}
