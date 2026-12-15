import "server-only";
import { serviceClient } from "./supabase/admin";

// Brochures are owned by TACRM: table `brochures` (programme_id, version, pdf_path, is_current,
// published_at) and the private storage bucket `brochures`. The website only reads the current one.

export async function currentBrochure(programmeSlug: string) {
  const db = serviceClient();
  if (!db) return null;
  const { data: prog } = await db.from("programmes").select("id").eq("slug", programmeSlug).maybeSingle();
  if (!prog) return null;
  const { data } = await db
    .from("brochures")
    .select("id, version, pdf_path")
    .eq("programme_id", (prog as { id: string }).id)
    .eq("is_current", true)
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data as { id: string; version: string | number; pdf_path: string } | null) ?? null;
}

export async function signedBrochureUrl(pdfPath: string) {
  const db = serviceClient();
  if (!db) return null;
  const { data } = await db.storage.from("brochures").createSignedUrl(pdfPath, 300, { download: true });
  return data?.signedUrl ?? null;
}
