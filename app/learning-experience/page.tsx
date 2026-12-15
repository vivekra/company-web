import Link from "next/link";
import { Bot, ClipboardCheck, FlaskConical, Presentation, UserRound, Users } from "lucide-react";
import { STAGES } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({
  title: "Learning Experience",
  description: "How learning works at Talentegra: four modules from Foundations to Capstone, hands-on labs, human trainers, AI mentors and a panel-assessed capstone project.",
  path: "/learning-experience",
});

const PARTS = [
  { icon: UserRound, t: "Human trainers lead", d: "A Talentegra trainer leads each programme, reviews the curriculum before every batch and runs every assessment." },
  { icon: FlaskConical, t: "Hands-on practical work", d: "Every module has practical work with the tools engineers use today, from Terraform and Kubernetes to vLLM and PostgreSQL." },
  { icon: Bot, t: "AI mentors between sessions", d: "A labelled AI mentor answers questions, explains errors and quizzes you, under the supervision of your trainer." },
  { icon: ClipboardCheck, t: "Clear assessment", d: "Practical tasks check each module. The capstone is assessed against published criteria by a panel." },
  { icon: Presentation, t: "A capstone you present", d: "You design, build and defend one substantial project. It becomes the centre of your portfolio." },
  { icon: Users, t: "Counselling before you join", d: "A free consultation covers your background, the right programme, the fee, the duration, the format and the next batch date." },
];

export default function LearningExperience() {
  return (
    <>
      <PageHero crumbs={[{ href: "/learning-experience", label: "Learning Experience" }]} eyebrow="Learning experience" title="How you learn at Talentegra" intro="A consistent structure, practical work in every module, human trainers and AI mentors working together, and a capstone you present to a panel." />
      <Section title="Four modules in every programme" intro="Whatever the subject, you move through the same four stages.">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <li key={s} className="card">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl font-display text-[18px] font-extrabold text-white ${i === 3 ? "bg-accent" : "bg-brand"}`}>0{i + 1}</span>
              <p className="mt-4 font-display text-[19px] font-bold">{s}</p>
              <p className="mt-2 text-[15px] text-dim">{["Core concepts and tools with short practical checks.", "The everyday work of the role on realistic projects.", "Reliability, security, cost and troubleshooting in production.", "One project designed, built and defended before a panel."][i]}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="bg" title="What the experience includes">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PARTS.map(({ icon: Icon, t, d }) => (
            <div key={t} className="card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-text"><Icon size={21} aria-hidden /></span>
              <p className="mt-4 font-display text-[18px] font-bold">{t}</p>
              <p className="mt-2 text-[15px] text-dim">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Formats and schedules">
        <div className="prose-t">
          <p>The delivery format, schedule and duration are confirmed for each batch and shared during your free consultation, so you can choose a batch that fits around study or work.</p>
          <p>Our centre is at 23, Cholan Street, Mylarasu Nagar, Chrompet, Chennai. <Link href="/contact">Contact us</Link> or <Link href="/admissions">book a consultation</Link> to hear about the next batch for your programme.</p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
