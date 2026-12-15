"use client";
import { AI } from "@/lib/assistant";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { Category, Programme } from "@/lib/content";
import { ProgrammeCard } from "./ProgrammeCard";

export function ProgrammeExplorer({ programmes, categories }: { programmes: Programme[]; categories: Category[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState(params.get("category") ?? "");
  const [level, setLevel] = useState(params.get("level") ?? "");
  const levels = useMemo(() => [...new Set(programmes.map((p) => p.level))], [programmes]);
  const topLevel = categories.filter((c) => !c.parent);

  const sync = (next: { q?: string; category?: string; level?: string }) => {
    const s = new URLSearchParams();
    const v = { q, category: cat, level, ...next };
    Object.entries(v).forEach(([k, val]) => val && s.set(k, val));
    router.replace(`/programmes${s.size ? `?${s}` : ""}`, { scroll: false });
  };

  const inCat = (p: Programme) => !cat || p.category === cat || categories.find((c) => c.slug === p.category)?.parent === cat;
  const needle = q.trim().toLowerCase();
  const results = programmes.filter((p) =>
    inCat(p) && (!level || p.level === level) &&
    (!needle || [p.title, p.summary, p.description, ...p.keywords, ...p.modules.map((m) => `${m.title} ${m.topics} ${m.tools}`)].join(" ").toLowerCase().includes(needle)));

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <span className="sr-only">Search programmes</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-dim" aria-hidden />
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); sync({ q: e.target.value }); }} placeholder="Search by skill or tool, e.g. Terraform, vLLM, React" className="field pl-11" />
        </label>
        <label className="block">
          <span className="sr-only">Field</span>
          <select value={cat} onChange={(e) => { setCat(e.target.value); sync({ category: e.target.value }); }} className="field md:w-60">
            <option value="">All fields</option>
            {topLevel.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                <option value={c.slug}>{c.name} (all)</option>
                {categories.filter((k) => k.parent === c.slug).map((k) => <option key={k.slug} value={k.slug}>{k.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Level</span>
          <select value={level} onChange={(e) => { setLevel(e.target.value); sync({ level: e.target.value }); }} className="field md:w-56">
            <option value="">All levels</option>
            {levels.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-5 text-[14px] text-dim" role="status">{results.length} programme{results.length === 1 ? "" : "s"}{(q || cat || level) && (
        <button onClick={() => { setQ(""); setCat(""); setLevel(""); router.replace("/programmes", { scroll: false }); }} className="ml-3 inline-flex items-center gap-1 font-semibold text-brand-text"><X size={14} aria-hidden /> Clear filters</button>
      )}</p>
      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {results.map((p) => <ProgrammeCard key={p.slug} p={p} category={categories.find((c) => c.slug === p.category)} />)}
      </div>
      {results.length === 0 && <p className="mt-6 rounded-xl bg-bg p-6 text-center text-dim">No programme matches that search. Try another skill, or ask {AI} for a recommendation.</p>}
    </div>
  );
}
