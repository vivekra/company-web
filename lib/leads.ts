import { AI } from "@/lib/assistant";
import "server-only";
import { serviceClient } from "./supabase/admin";

// The single insert path for every lead: web forms (server actions) and the Meera assistant
// (through /api/meera/lead). Leads go into the Supabase `leads` table shared with TACRM, and an
// alert email goes to admissions. With neither configured, the lead is only logged (local dev).

export type LeadSource =
  | "website_enquiry"
  | "brochure_request"
  | "consultation_booking"
  | "corporate_enquiry"
  | "ai_assistant";

export type LeadInput = {
  source: LeadSource;
  fullName: string;
  email?: string;
  phone?: string;
  programmeSlug?: string;
  message?: string;
  company?: string;
  teamSize?: string;
  preferredContact?: string;
  utm?: Partial<Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_term" | "utm_content", string>>;
  consentAt: string;
  /** Extra lead_event recorded alongside the lead (for example an assistant conversation summary). */
  event?: { type: string; payload: Record<string, unknown> };
};

export type LeadResult = { ok: boolean; stored: boolean; leadId?: string };

async function storeInSupabase(lead: LeadInput): Promise<string | null> {
  const db = serviceClient();
  if (!db) return null;

  let programmeId: string | null = null;
  if (lead.programmeSlug) {
    const { data } = await db.from("courses").select("id").eq("slug", lead.programmeSlug).maybeSingle();
    programmeId = (data as { id: string } | null)?.id ?? null;
  }

  // capture_lead (owned by TACRM) inserts the lead, or de-duplicates on email or phone against open
  // leads and logs an `enquiry_repeated` event. It returns the lead id.
  const { data, error } = await db.rpc("capture_lead", {
    p_source: lead.source,
    p_full_name: lead.fullName,
    p_email: lead.email?.toLowerCase() ?? null,
    p_phone: lead.phone ?? null,
    p_programme_id: null,
    p_course_id: programmeId,
    p_message: lead.message ?? null,
    p_consent_at: lead.consentAt,
    p_details: {
      ...lead.utm,
      source_detail: lead.programmeSlug ? `website:${lead.source}:${lead.programmeSlug}` : `website:${lead.source}`,
      preferred_contact: lead.preferredContact ?? null,
      company: lead.company ?? null,
      team_size: lead.teamSize ?? null,
    },
  });
  if (error) throw new Error(`capture_lead failed: ${error.message}`);
  const leadId = (typeof data === "string" ? data : (data as { id?: string } | null)?.id) ?? null;
  if (!leadId) throw new Error("capture_lead returned no id");

  if (lead.event) {
    const { error: evErr } = await db.from("lead_events").insert({ lead_id: leadId, type: lead.event.type, payload: lead.event.payload });
    if (evErr) console.error("[lead] event insert failed", evErr.message);
  }
  return leadId;
}

const LABEL: Record<LeadSource, string> = {
  website_enquiry: "Website enquiry",
  brochure_request: "Brochure request",
  consultation_booking: "Consultation booking",
  corporate_enquiry: "Corporate enquiry",
  ai_assistant: `${AI} AI assistant`,
};

async function alertAdmissions(lead: LeadInput) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMISSIONS_ALERT_EMAIL ?? "enquiry@talentegra.com";
  if (!key) return false;
  const from = process.env.EMAIL_FROM ?? "Talentegra Website <no-reply@talentegra.com>";
  const text = [
    `Type: ${LABEL[lead.source]}`,
    `Name: ${lead.fullName}`,
    `Email: ${lead.email ?? "-"}`,
    `Phone: ${lead.phone ?? "-"}`,
    `Programme: ${lead.programmeSlug ?? "-"}`,
    lead.company ? `Company: ${lead.company}` : "",
    lead.teamSize ? `Team size: ${lead.teamSize}` : "",
    lead.preferredContact ? `Preferred contact: ${lead.preferredContact}` : "",
    "",
    lead.message ?? "",
  ].filter(Boolean).join("\n");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: [to], reply_to: lead.email, subject: `${LABEL[lead.source]}: ${lead.fullName}`, text }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`resend ${r.status}`);
  return true;
}

export async function createLead(lead: LeadInput): Promise<LeadResult> {
  const [stored, mailed] = await Promise.allSettled([storeInSupabase(lead), alertAdmissions(lead)]);
  const leadId = stored.status === "fulfilled" ? stored.value ?? undefined : undefined;
  if (stored.status === "rejected") console.error("[lead] supabase failed", stored.reason);
  if (mailed.status === "rejected") console.error("[lead] email failed", mailed.reason);
  const anyConfigured = Boolean(serviceClient()) || Boolean(process.env.RESEND_API_KEY);
  if (!anyConfigured) {
    console.warn("[lead] no Supabase or email configured; lead only logged:", { ...lead, email: lead.email ? "(set)" : undefined, phone: lead.phone ? "(set)" : undefined });
    return { ok: true, stored: false };
  }
  const ok = Boolean(leadId) || (mailed.status === "fulfilled" && mailed.value === true);
  return { ok, stored: Boolean(leadId), leadId };
}
