import Link from "next/link";
import { requireStaff } from "@/lib/admin";
import { signOut } from "./actions";

export const dynamic = "force-dynamic";

type Row = { id: string; slug: string; title: string; status: string; curriculum_status: string; fee_inr: number | null; updated_at: string | null };

export default async function AdminHome() {
  const staff = await requireStaff();
  if (!staff) return <div className="container py-16"><p className="card">The CMS needs Supabase. See README for setup.</p></div>;
  const { data } = await staff.db.from("programmes").select("id,slug,title,status,curriculum_status,fee_inr,updated_at").order("position");
  const rows = (data ?? []) as Row[];
  return (
    <div className="container py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="font-display text-[30px] font-extrabold">Programmes</h1><p className="text-[14.5px] text-dim">Signed in as {staff.name} ({staff.role}). Published changes appear on the site within five minutes.</p></div>
        <form action={signOut}><button className="btn btn-ghost">Sign out</button></form>
      </div>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full text-left text-[14.5px]">
          <thead className="border-b border-line bg-bg text-[13px] uppercase tracking-wider text-dim"><tr><th className="p-4">Programme</th><th className="p-4">Status</th><th className="p-4">Curriculum</th><th className="p-4">Fee</th><th className="p-4" /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="p-4 font-semibold">{r.title}</td>
                <td className="p-4"><span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${r.status === "published" ? "bg-brand-soft text-brand-text" : r.status === "draft" ? "bg-bg text-dim" : "bg-accent/10 text-accent-dark"}`}>{r.status}</span></td>
                <td className="p-4">{r.curriculum_status}</td>
                <td className="p-4">{r.fee_inr ? `₹${Number(r.fee_inr).toLocaleString("en-IN")}` : "On request"}</td>
                <td className="p-4 text-right"><Link href={`/admin/programmes/${r.slug}`} className="font-semibold text-brand-text underline">Edit</Link></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="p-6 text-dim">No programmes yet. Load supabase/seed.sql (see README).</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
