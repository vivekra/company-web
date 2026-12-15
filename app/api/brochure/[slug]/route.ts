import { cookies } from "next/headers";
import { currentBrochure, signedBrochureUrl } from "@/lib/brochures";
import { serviceClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Downloads the current brochure for a programme after a brochure request, and logs brochure_downloaded. */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const leadId = (await cookies()).get("tg_lead")?.value;
  if (!leadId) return Response.redirect(new URL(`/brochure?programme=${encodeURIComponent(slug)}`, req.url), 303);
  const b = await currentBrochure(slug);
  const url = b ? await signedBrochureUrl(b.pdf_path) : null;
  if (!b || !url) return Response.redirect(new URL(`/thank-you?type=brochure&programme=${encodeURIComponent(slug)}&unavailable=1`, req.url), 303);
  const db = serviceClient();
  await db?.from("lead_events").insert({ lead_id: leadId, type: "brochure_downloaded", payload: { programme: slug, brochure_id: b.id, version: b.version } });
  return Response.redirect(url, 303);
}
