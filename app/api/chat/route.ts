import Anthropic from "@anthropic-ai/sdk";
import { createLead } from "@/lib/leads";
import { meeraSystemPrompt, type MeeraLang } from "@/lib/meera";
import { PROGRAMMES } from "@/lib/content";
import { clientIp, rateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Fallback text chat for Meera, used when the LiveKit agent is not configured or does not join.
const MODEL = process.env.CHAT_MODEL ?? "claude-haiku-5-5";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const tools: Anthropic.Tool[] = [
  {
    name: "request_callback",
    description: "Ask Talentegra admissions to contact the visitor. Only call after the visitor gave a name and a phone number or email AND explicitly agreed to be contacted.",
    input_schema: {
      type: "object",
      properties: {
        name: { type: "string" },
        contact: { type: "string", description: "Phone number or email" },
        programme: { type: "string", enum: PROGRAMMES.map((p) => p.slug), description: "Programme of interest, if any" },
        summary: { type: "string", description: "One or two sentences on what they need" },
        consent: { type: "boolean", description: "True only if the visitor explicitly agreed to be contacted" },
      },
      required: ["name", "contact", "summary", "consent"],
    },
  },
];

async function runTool(input: unknown, lang: MeeraLang) {
  const i = (input ?? {}) as Record<string, unknown>;
  if (i.consent !== true) return "Consent not given. Ask the visitor whether Talentegra may contact them before submitting.";
  const name = String(i.name ?? "").trim().slice(0, 100);
  const contact = String(i.contact ?? "").trim().slice(0, 160);
  if (name.length < 2 || !contact) return "Missing name or contact. Ask the visitor for them.";
  const programme = PROGRAMMES.some((p) => p.slug === i.programme) ? String(i.programme) : undefined;
  const isEmail = EMAIL.test(contact);
  const summary = String(i.summary ?? "").slice(0, 1500);
  const res = await createLead({
    source: "ai_assistant",
    fullName: name,
    email: isEmail ? contact : undefined,
    phone: isEmail ? undefined : contact,
    programmeSlug: programme,
    message: summary,
    consentAt: new Date().toISOString(),
    event: { type: "assistant_conversation", payload: { channel: "chat", language: lang, summary, programme_interest: programme ?? null, livekit_room_id: null, transcript_path: null } },
  });
  return res.ok ? "Submitted. Tell the visitor the admissions team will contact them soon." : "Could not submit. Apologise and suggest calling +91 99011 00221.";
}

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json({ error: "not_configured" }, { status: 503 });
  if (rateLimited(`chat:${clientIp(req.headers)}`, 40, 10 * 60 * 1000)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let body: { messages?: unknown; lang?: string };
  try { body = await req.json(); } catch { return Response.json({ error: "bad_request" }, { status: 400 }); }
  const lang: MeeraLang = body.lang === "ta" || body.lang === "hi" ? body.lang : "en";
  const raw = body.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) return Response.json({ error: "bad_request" }, { status: 400 });
  const messages: Anthropic.MessageParam[] = [];
  for (const m of raw) {
    const role = (m as { role?: string })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim() || content.length > 1000) {
      return Response.json({ error: "bad_request" }, { status: 400 });
    }
    messages.push({ role, content });
  }
  if (messages[0].role !== "user" || messages[messages.length - 1].role !== "user") return Response.json({ error: "bad_request" }, { status: 400 });

  try {
    const client = new Anthropic({ apiKey });
    for (let step = 0; step < 3; step++) {
      const res = await client.messages.create({ model: MODEL, max_tokens: 600, system: meeraSystemPrompt(lang), tools, messages });
      if (res.stop_reason !== "tool_use") {
        const reply = res.content.map((b) => (b.type === "text" ? b.text : "")).join("\n").trim();
        return Response.json({ reply: reply || "Sorry, could you rephrase that?" });
      }
      messages.push({ role: "assistant", content: res.content as Anthropic.ContentBlockParam[] });
      const results: Anthropic.ToolResultBlockParam[] = [];
      for (const b of res.content) if (b.type === "tool_use") results.push({ type: "tool_result", tool_use_id: b.id, content: await runTool(b.input, lang) });
      messages.push({ role: "user", content: results });
    }
    return Response.json({ reply: "Thank you. Please book a consultation at /admissions and our team will get back to you." });
  } catch (e) {
    console.error("[chat] failed", e);
    return Response.json({ error: "chat_failed" }, { status: 502 });
  }
}
