import "server-only";
import { redirect } from "next/navigation";
import { sessionClient } from "./supabase/server";

export const STAFF_ROLES = ["admin", "content_editor"] as const;

/** Returns the signed-in staff member, or redirects to the login page. Role comes from profiles.role (RLS also enforces it). */
export async function requireStaff() {
  const db = await sessionClient();
  if (!db) return null;
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await db.from("profiles").select("role, full_name").eq("id", user.id).maybeSingle();
  const role = (profile as { role?: string } | null)?.role;
  if (!role || !STAFF_ROLES.includes(role as (typeof STAFF_ROLES)[number])) redirect("/admin/login?error=forbidden");
  return { db, user, role, name: (profile as { full_name?: string }).full_name ?? user.email };
}
