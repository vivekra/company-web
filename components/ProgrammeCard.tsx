import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import type { Category, Programme } from "@/lib/content";
import { feeLabel } from "@/lib/content";
import { Pill } from "./ui";

export function ProgrammeCard({ p, category }: { p: Programme; category?: Category }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex flex-wrap items-center gap-2">
        {category && <Pill>{category.name}</Pill>}
        <Pill tone="muted">{p.level}</Pill>
      </div>
      <h3 className="mt-4 font-display text-[20px] font-extrabold leading-snug">
        <Link href={`/programmes/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{p.title}</Link>
      </h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-dim">{p.summary}</p>
      <ol className="mt-5 grid grid-cols-4 gap-1.5" aria-label="Four modules">
        {p.modules.map((m) => (
          <li key={m.position} title={`${m.stage}: ${m.title}`} className={`h-1.5 rounded-full ${m.position === 4 ? "bg-accent" : "bg-brand"}`} />
        ))}
      </ol>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[14px]">
        <span className="inline-flex items-center gap-1.5 text-dim"><Layers size={15} aria-hidden /> 4 modules · {feeLabel(p)}</span>
        <Link href={`/programmes/${p.slug}`} className="relative z-10 inline-flex items-center gap-1 font-semibold text-brand-text" tabIndex={-1} aria-hidden>
          View <ArrowRight size={15} aria-hidden className="transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
