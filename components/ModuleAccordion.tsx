import { ChevronDown } from "lucide-react";
import type { Module } from "@/lib/content";

export function ModuleAccordion({ modules }: { modules: Module[] }) {
  return (
    <div className="space-y-3">
      {modules.map((m) => (
        <details key={m.position} className="group rounded-2xl border border-line bg-white open:shadow-md" open={m.position === 1}>
          <summary className="flex cursor-pointer list-none items-center gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-[17px] font-extrabold text-white ${m.position === 4 ? "bg-accent" : "bg-brand"}`}>0{m.position}</span>
            <span className="flex-1">
              <span className="block text-[12.5px] font-semibold uppercase tracking-wider text-dim">Module {m.position} · {m.stage}</span>
              <span className="mt-0.5 block font-display text-[18px] font-bold leading-snug md:text-[20px]">{m.title}</span>
            </span>
            <ChevronDown size={20} aria-hidden className="shrink-0 transition group-open:rotate-180" />
          </summary>
          <div className="grid gap-5 border-t border-line px-5 pb-6 pt-5 md:grid-cols-3 md:px-6">
            <div><p className="text-[12.5px] font-semibold uppercase tracking-wider text-brand-text">Topics</p><p className="mt-2 text-[15px] leading-relaxed">{m.topics}</p></div>
            <div><p className="text-[12.5px] font-semibold uppercase tracking-wider text-brand-text">{m.position === 4 ? "Assessment" : "Practical work"}</p><p className="mt-2 text-[15px] leading-relaxed">{m.practical}</p></div>
            <div><p className="text-[12.5px] font-semibold uppercase tracking-wider text-brand-text">Tools</p><p className="mt-2 text-[15px] leading-relaxed">{m.tools}</p></div>
          </div>
        </details>
      ))}
    </div>
  );
}
