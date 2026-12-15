"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { sessionClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/admin";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import { headers } from "next/headers";

export type AdminState = { error?: string; ok?: boolean };

export async function signIn(_prev: AdminState, form: FormData): Promise<AdminState> {
  const db = await sessionClient();
  if (!db) return { error: "Supabase is not configured." };
  if (rateLimited(`login:${clientIp(await headers())}`, 8, 15 * 60 * 1000)) return { error: "Too many attempts. Try again in 15 minutes." };
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email or password is incorrect." };
  redirect("/admin");
}

export async function signOut() {
  const db = await sessionClient();
  await db?.auth.signOut();
  redirect("/admin/login");
}

const lines = (v: string) => v.split(/\r?\n|,(?![^(]*\))/).map((s) => s.trim()).filter(Boolean);

const programmeSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  title: z.string().trim().min(5).max(160),
  short_title: z.string().trim().min(3).max(80),
  status: z.enum(["draft", "published", "archived"]),
  curriculum_status: z.enum(["proposed", "approved"]),
  level: z.string().trim().min(3).max(60),
  audience: z.string().trim().min(10).max(500),
  summary: z.string().trim().min(20).max(300),
  description: z.string().trim().min(50).max(2000),
  certification: z.string().trim().max(500),
  outcomes: z.string(),
  career_roles: z.string(),
  lab_note: z.string().trim().max(500),
  fee_inr: z.string().trim().regex(/^$|^\d{4,7}$/, "Fee must be a whole number of rupees"),
  duration: z.string().trim().max(80),
  formats: z.string(),
});

export async function saveProgramme(_prev: AdminState, form: FormData): Promise<AdminState> {
  const staff = await requireStaff();
  if (!staff) return { error: "Supabase is not configured." };
  const raw = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]));
  const p = programmeSchema.safeParse(raw);
  if (!p.success) return { error: p.error.issues.map((i) => `${i.path[0]}: ${i.message}`).join("; ") };
  const d = p.data;
  const fee = d.fee_inr ? Number(d.fee_inr) : null;
  if (fee !== null && (fee < 75000 || fee > 150000)) return { error: "Fee must be between ₹75,000 and ₹1,50,000." };

  const modules = [1, 2, 3, 4].map((n) => ({
    programme_id: d.id,
    position: n,
    title: String(raw[`m${n}_title`] ?? "").trim(),
    topics: lines(String(raw[`m${n}_topics`] ?? "")),
    practical: String(raw[`m${n}_practical`] ?? "").trim(),
    tools: lines(String(raw[`m${n}_tools`] ?? "")),
  }));
  if (modules.some((m) => !m.title || !m.topics.length || !m.practical || !m.tools.length)) {
    return { error: "Every programme needs all four modules, each with a title, topics, practical work and tools." };
  }

  const { db } = staff;
  // Modules first, so a published programme always has all four (positions 1 to 4 are unique in the database).
  const { error: mErr } = await db.from("programme_modules").upsert(modules, { onConflict: "programme_id,position" });
  if (mErr) return { error: `Modules: ${mErr.message}` };
  const { error } = await db.from("programmes").update({
    title: d.title,
    short_title: d.short_title,
    status: d.status,
    curriculum_status: d.curriculum_status,
    level: d.level,
    audience: d.audience,
    summary: d.summary,
    description: d.description,
    certification: d.certification,
    outcomes: lines(d.outcomes),
    career_roles: lines(d.career_roles),
    lab_note: d.lab_note || null,
    fee_inr: fee,
    duration: d.duration || null,
    formats: lines(d.formats),
    updated_at: new Date().toISOString(),
  }).eq("id", d.id);
  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  return { ok: true };
}
