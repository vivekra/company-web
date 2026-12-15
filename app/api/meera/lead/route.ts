import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { createLead } from "@/lib/leads";
import { PROGRAMMES } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Called by the Meera LiveKit agent (agent/agent.py) after the visitor has agreed to be contacted.
// Uses the same createLead() path as the web forms, so de-duplication and alerts are identical.

const body = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160).optional(),
  phone: z.string().trim().regex(/^\+?[0-9][0-9 ()-]{7,19}$/).optional(),
  programme: z.enum(PROGRAMMES.map((p) => p.slug) as [string, ...string[]]).optional(),
  summary: z.string().trim().max(1500),
  channel: z.enum(["chat", "voice"]),
  language: z.enum(["en", "ta", "hi"]).default("en"),
  consent: z.literal(true),
  livekitRoomId: z.string().max(80).optional(),
  transcriptPath: z.string().max(300).optional(),
}).refine((b) => b.email || b.phone, "email or phone required");

function authorised(req: Request) {
  const expected = process.env.MEERA_AGENT_SECRET;
  const got = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!expected || got.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(expected));
}

export async function POST(req: Request) {
  if (!authorised(req)) return Response.json({ error: "unauthorised" }, { status: 401 });
  let parsed;
  try {
    parsed = body.safeParse(await req.json());
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (!parsed.success) return Response.json({ error: "invalid", issues: parsed.error.issues.map((i) => i.message) }, { status: 422 });
  const b = parsed.data;
  const res = await createLead({
    source: "ai_assistant",
    fullName: b.name,
    email: b.email,
    phone: b.phone,
    programmeSlug: b.programme,
    message: b.summary,
    consentAt: new Date().toISOString(),
    event: {
      type: "assistant_conversation",
      payload: { channel: b.channel, language: b.language, summary: b.summary, programme_interest: b.programme ?? null, livekit_room_id: b.livekitRoomId ?? null, transcript_path: b.transcriptPath ?? null },
    },
  });
  return Response.json({ ok: res.ok, stored: res.stored }, { status: res.ok ? 200 : 502 });
}
