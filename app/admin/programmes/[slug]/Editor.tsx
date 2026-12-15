"use client";
import { useActionState } from "react";
import Link from "next/link";
import { saveProgramme, type AdminState } from "../../actions";

export type EditorData = {
  id: string; slug: string; title: string; short_title: string; status: string; curriculum_status: string; level: string; audience: string;
  summary: string; description: string; certification: string; outcomes: string[]; career_roles: string[]; lab_note: string | null;
  fee_inr: number | null; duration: string | null; formats: string[];
  modules: { position: number; title: string; topics: string[]; practical: string; tools: string[] }[];
};

const STAGES = ["Foundations", "Professional Skills", "Advanced Practice", "Capstone"];

function F({ label, name, value, area, rows = 3, hint }: { label: string; name: string; value: string; area?: boolean; rows?: number; hint?: string }) {
  return (
    <label className="block">
      <span className="text-[14px] font-semibold">{label}</span>
      {hint && <span className="block text-[12.5px] text-dim">{hint}</span>}
      {area ? <textarea name={name} defaultValue={value} rows={rows} className="field mt-1.5" /> : <input name={name} defaultValue={value} className="field mt-1.5" />}
    </label>
  );
}

export function Editor({ p }: { p: EditorData }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(saveProgramme, {});
  const mod = (n: number) => p.modules.find((m) => m.position === n);
  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="id" value={p.id} />
      <input type="hidden" name="slug" value={p.slug} />
      <div className="card grid gap-4 md:grid-cols-2">
        <F label="Title" name="title" value={p.title} />
        <F label="Short title" name="short_title" value={p.short_title} />
        <label className="block"><span className="text-[14px] font-semibold">Status</span>
          <select name="status" defaultValue={p.status} className="field mt-1.5"><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
        <label className="block"><span className="text-[14px] font-semibold">Curriculum</span>
          <select name="curriculum_status" defaultValue={p.curriculum_status} className="field mt-1.5"><option value="proposed">Proposed (needs trainer approval)</option><option value="approved">Approved</option></select></label>
        <F label="Level" name="level" value={p.level} />
        <F label="Fee in rupees" name="fee_inr" value={p.fee_inr ? String(p.fee_inr) : ""} hint="₹75,000 to ₹1,50,000. Leave empty to show “Fee on request”." />
        <F label="Duration" name="duration" value={p.duration ?? ""} hint="Leave empty to show “Shared during counselling”." />
        <F label="Formats" name="formats" value={p.formats.join("\n")} area rows={2} hint="One per line, for example Classroom (Chennai)" />
      </div>
      <div className="card grid gap-4">
        <F label="Summary" name="summary" value={p.summary} area rows={2} />
        <F label="Description" name="description" value={p.description} area rows={4} />
        <F label="Who it's for" name="audience" value={p.audience} area rows={2} />
        <F label="Certification alignment" name="certification" value={p.certification} area rows={2} />
        <F label="Outcomes" name="outcomes" value={p.outcomes.join("\n")} area rows={4} hint="One per line" />
        <F label="Career roles" name="career_roles" value={p.career_roles.join("\n")} area rows={4} hint="One per line" />
        <F label="Lab note" name="lab_note" value={p.lab_note ?? ""} area rows={2} />
      </div>
      {[1, 2, 3, 4].map((n) => {
        const m = mod(n);
        return (
          <fieldset key={n} className="card grid gap-4">
            <legend className="font-display text-[18px] font-bold">Module {n}: {STAGES[n - 1]}</legend>
            <F label="Module title" name={`m${n}_title`} value={m?.title ?? ""} />
            <F label="Topics" name={`m${n}_topics`} value={(m?.topics ?? []).join("\n")} area rows={5} hint="One per line" />
            <F label={n === 4 ? "Assessment" : "Practical work"} name={`m${n}_practical`} value={m?.practical ?? ""} area rows={3} />
            <F label="Tools" name={`m${n}_tools`} value={(m?.tools ?? []).join("\n")} area rows={3} hint="One per line" />
          </fieldset>
        );
      })}
      <div className="sticky bottom-4 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-lg">
        <button disabled={pending} className="btn btn-primary disabled:opacity-60">{pending ? "Saving…" : "Save"}</button>
        <Link href={`/programmes/${p.slug}`} target="_blank" className="font-semibold text-brand-text underline">View on site</Link>
        {state.ok && <p role="status" className="text-[14px] font-semibold text-brand-text">Saved.</p>}
        {state.error && <p role="alert" className="text-[14px] font-medium text-accent-dark">{state.error}</p>}
      </div>
    </form>
  );
}
