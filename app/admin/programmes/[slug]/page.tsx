import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin";
import { Editor, type EditorData } from "./Editor";

export const dynamic = "force-dynamic";

const arr = (v: unknown) => (Array.isArray(v) ? (v as string[]) : typeof v === "string" && v ? v.split(/,\s*/) : []);

export default async function EditProgramme({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staff = await requireStaff();
  if (!staff) return <div className="container py-16"><p className="card">The CMS needs Supabase. See README for setup.</p></div>;
  const { data } = await staff.db.from("programmes").select("*, programme_modules(position,title,topics,practical,tools)").eq("slug", slug).maybeSingle();
  if (!data) notFound();
  const r = data as Record<string, unknown> & { programme_modules: Record<string, unknown>[] };
  const p: EditorData = {
    id: String(r.id), slug: String(r.slug), title: String(r.title), short_title: String(r.short_title ?? ""), status: String(r.status), curriculum_status: String(r.curriculum_status ?? "proposed"),
    level: String(r.level ?? ""), audience: String(r.audience ?? ""), summary: String(r.summary ?? ""), description: String(r.description ?? ""), certification: String(r.certification ?? ""),
    outcomes: arr(r.outcomes), career_roles: arr(r.career_roles), lab_note: (r.lab_note as string | null) ?? null, fee_inr: r.fee_inr === null ? null : Number(r.fee_inr),
    duration: (r.duration as string | null) ?? null, formats: arr(r.formats),
    modules: r.programme_modules.map((m) => ({ position: Number(m.position), title: String(m.title ?? ""), topics: arr(m.topics), practical: String(m.practical ?? ""), tools: arr(m.tools) })),
  };
  return (
    <div className="container max-w-4xl py-12">
      <Link href="/admin" className="text-[14px] font-semibold text-brand-text underline">All programmes</Link>
      <h1 className="mt-3 font-display text-[28px] font-extrabold">{p.title}</h1>
      <p className="mt-1 text-[14.5px] text-dim">Every published programme must have exactly four modules. Mark the curriculum Approved once the trainer has signed it off.</p>
      <div className="mt-8"><Editor p={p} /></div>
    </div>
  );
}
