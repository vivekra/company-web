"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createLead, type LeadSource } from "@/lib/leads";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { PROGRAMMES } from "@/lib/content";

export type FormState = { ok: boolean; message?: string; errors?: Record<string, string> };

const KINDS = {
  consultation: "consultation_booking",
  brochure: "brochure_request",
  corporate: "corporate_enquiry",
  contact: "website_enquiry",
} as const satisfies Record<string, LeadSource>;
type Kind = keyof typeof KINDS;

const slugs = PROGRAMMES.map((p) => p.slug) as [string, ...string[]];
const phone = z.string().trim().regex(/^\+?[0-9][0-9 ()-]{7,19}$/, "Enter a valid phone number, for example +91 98765 43210");
const optional = (s: z.ZodString) => s.optional().or(z.literal("").transform(() => undefined));

const base = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(160),
  consent: z.literal("on", { errorMap: () => ({ message: "Please agree so we can contact you" }) }),
});

const schemas = {
  consultation: base.extend({
    phone,
    programme: z.enum(slugs).optional().or(z.literal("").transform(() => undefined)),
    preferredContact: z.enum(["phone", "whatsapp", "email"]).default("phone"),
    message: optional(z.string().trim().max(1500)),
  }),
  brochure: base.extend({ phone, programme: z.enum(slugs, { errorMap: () => ({ message: "Choose a programme" }) }) }),
  corporate: base.extend({
    phone,
    company: z.string().trim().min(2, "Enter your organisation's name").max(120),
    teamSize: z.enum(["1-10", "11-25", "26-50", "51-100", "100+"], { errorMap: () => ({ message: "Choose a team size" }) }),
    programme: z.enum(slugs).optional().or(z.literal("").transform(() => undefined)),
    message: z.string().trim().min(10, "Tell us a little about your team's goals").max(2000),
  }),
  contact: base.extend({
    phone: phone.optional().or(z.literal("").transform(() => undefined)),
    message: z.string().trim().min(5, "Enter your message").max(2000),
  }),
} as const;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export async function submitLead(_prev: FormState, form: FormData): Promise<FormState> {
  const kind = String(form.get("kind") ?? "") as Kind;
  if (!(kind in schemas)) return { ok: false, message: "Unknown form." };

  // Honeypot: real visitors never see or fill this field.
  if (String(form.get("website") ?? "")) redirect(`/thank-you?type=${kind}`);

  const h = await headers();
  const ip = clientIp(h);
  if (rateLimited(`form:${ip}`, 6, 10 * 60 * 1000)) {
    return { ok: false, message: "You've sent several forms in a short time. Please wait a few minutes, or call +91 99011 00221." };
  }
  if (!(await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip))) {
    return { ok: false, message: "We couldn't verify you're human. Please refresh the page and try again." };
  }

  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  const parsed = schemas[kind].safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { ok: false, message: "Please check the highlighted fields.", errors };
  }
  const d = parsed.data as Record<string, string | undefined>;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = raw[k]?.trim().slice(0, 120);
    if (v) utm[k] = v;
  }

  const res = await createLead({
    source: KINDS[kind],
    fullName: d.fullName!,
    email: d.email,
    phone: d.phone,
    programmeSlug: d.programme,
    message: d.message,
    company: d.company,
    teamSize: d.teamSize,
    preferredContact: d.preferredContact,
    utm,
    consentAt: new Date().toISOString(),
  });
  if (!res.ok) {
    return { ok: false, message: "Something went wrong on our side. Please try again, or call +91 99011 00221 or email enquiry@talentegra.com." };
  }
  if (kind === "brochure" && res.leadId) {
    // Lets /api/brochure/[slug] log the download against this lead.
    (await cookies()).set("tg_lead", res.leadId, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 * 24, path: "/api/brochure" });
  }
  const q = new URLSearchParams({ type: kind });
  if (d.programme) q.set("programme", d.programme);
  redirect(`/thank-you?${q.toString()}`);
}
