import Link from "next/link";
import { getMentors, getProgrammes } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { AiAvatar } from "@/components/AiAvatar";
import { CtaBand, PageHero, Pill, Section } from "@/components/ui";

export const revalidate = 300;
export const metadata = pageMeta({
  title: "AI Mentors",
  description: "Talentegra AI mentors are AI avatars that support learners between sessions. Every AI mentor is trained and supervised by a Talentegra human trainer, who leads teaching and assessment.",
  path: "/mentors",
});

export default async function MentorsPage() {
  const [mentors, programmes] = await Promise.all([getMentors(), getProgrammes()]);
  return (
    <>
      <PageHero crumbs={[{ href: "/mentors", label: "Mentors" }]} eyebrow="Mentors" title="AI mentors, led by human trainers" intro="Each programme has an AI mentor: an AI avatar that helps you between sessions. It is always labelled as AI, and it is trained and supervised by a Talentegra human trainer." />
      <Section tone="bg">
        <div className="grid gap-6 md:grid-cols-2">
          {mentors.map((x, i) => (
            <article key={x.slug} id={x.slug} className="card flex scroll-mt-28 gap-5">
              <AiAvatar hue={i} size={80} />
              <div>
                <Pill>AI mentor</Pill>
                <h2 className="mt-2 font-display text-[21px] font-extrabold">{x.name}</h2>
                <p className="text-[14.5px] font-semibold text-brand-text">{x.focus}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-dim">{x.bio}</p>
                <p className="mt-3 text-[13px] font-semibold text-dim">Trained and supervised by a Talentegra human trainer</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {x.programmes.map((s) => {
                    const p = programmes.find((y) => y.slug === s);
                    return p ? <li key={s}><Link href={`/programmes/${s}`} className="rounded-full border border-line px-3 py-1 text-[13px] font-medium hover:border-brand">{p.shortTitle}</Link></li> : null;
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section title="How AI mentors work">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="prose-t">
            <h3>What an AI mentor does</h3>
            <ul>
              <li>Explains concepts again, in different ways, as often as you need.</li>
              <li>Guides you through lab steps and error messages without handing you the answer.</li>
              <li>Quizzes you before module checks and the capstone review.</li>
            </ul>
          </div>
          <div className="prose-t">
            <h3>What stays with your human trainer</h3>
            <ul>
              <li>Teaching sessions and the curriculum for your batch.</li>
              <li>Every assessment and the capstone panel.</li>
              <li>Reviewing the AI mentor's guidance and correcting it where needed.</li>
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
