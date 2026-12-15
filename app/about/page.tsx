import Link from "next/link";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "About Us",
  description: "Talentegra is a premium technology academy in Chrompet, Chennai, offering four-module programmes in DevOps, cloud, Kubernetes, open-source AI inference, infrastructure and software development.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ href: "/about", label: "About Us" }]} eyebrow="About Talentegra" title="A premium technology academy in Chennai" intro={`${SITE.tagline} We help graduates and working engineers build the skills for modern infrastructure, cloud, AI and software roles.`} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-t">
            <h2>What we believe</h2>
            <p>Good technical education is structured, practical and honest. That is why every Talentegra programme follows the same four modules, Foundations, Professional Skills, Advanced Practice and a Capstone, and why every module includes hands-on work with the tools engineers use today.</p>
            <p>We pair human trainers with AI mentors. Trainers lead the teaching and every assessment; AI mentors, always labelled as AI, support learners between sessions under the trainer's supervision.</p>
            <h2>How we work with learners</h2>
            <ul>
              <li>We give honest advice in a free consultation, including when a programme is not the right fit.</li>
              <li>We do not guarantee jobs, invent statistics or create false urgency.</li>
              <li>We publish our curricula and review them before every batch so they stay current.</li>
            </ul>
            <h2>What we teach</h2>
            <p>Eight programmes across cloud computing (AWS and Microsoft Azure), DevOps, Kubernetes, artificial intelligence, data centre infrastructure, virtualisation and software development. <Link href="/programmes">Explore the programmes</Link>.</p>
          </div>
          <aside className="card h-fit bg-bg">
            <p className="font-display text-[18px] font-bold">Visit or contact us</p>
            <address className="mt-3 not-italic text-[15px] leading-relaxed">
              {SITE.name}<br />{SITE.address.display}
            </address>
            <p className="mt-3 text-[15px]"><a href={SITE.phoneHref} className="font-semibold text-brand-text">{SITE.phone}</a><br /><a href={SITE.emailHref} className="font-semibold text-brand-text">{SITE.email}</a></p>
            <div className="mt-5 flex flex-wrap gap-2"><Link href="/contact" className="btn btn-primary">Contact us</Link><a href={SITE.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Open in Maps</a></div>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
