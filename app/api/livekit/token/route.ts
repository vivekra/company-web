import { AccessToken, RoomAgentDispatch, RoomConfiguration } from "livekit-server-sdk";
import { randomUUID } from "node:crypto";
import { clientIp, rateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LANGS = ["en", "ta", "hi"] as const;
type Lang = (typeof LANGS)[number];

/**
 * Issues a short-lived LiveKit token for one private room per visitor and dispatches the Meera agent
 * (agent/agent.py, registered as MEERA_AGENT_NAME) into it. The same agent serves chat (mode=text) and voice.
 */
export async function POST(req: Request) {
  const url = process.env.LIVEKIT_URL;
  const key = process.env.LIVEKIT_API_KEY;
  const secret = process.env.LIVEKIT_API_SECRET;
  if (!url || !key || !secret) return Response.json({ error: "not_configured" }, { status: 503 });

  if (rateLimited(`lk:${clientIp(req.headers)}`, 12, 10 * 60 * 1000)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let mode: "voice" | "text" = "voice";
  let lang: Lang = "en";
  let page = "/";
  try {
    const body = (await req.json()) as { mode?: string; lang?: string; page?: string };
    if (body?.mode === "text") mode = "text";
    if (LANGS.includes(body?.lang as Lang)) lang = body.lang as Lang;
    if (typeof body?.page === "string" && body.page.startsWith("/")) page = body.page.slice(0, 120);
  } catch {
    /* no body: voice in English */
  }

  const room = `meera-${randomUUID().slice(0, 12)}`;
  const identity = `visitor-${randomUUID().slice(0, 8)}`;
  const at = new AccessToken(key, secret, {
    identity,
    name: "Website visitor",
    ttl: mode === "text" ? "30m" : "10m",
    attributes: { mode, lang, page },
  });
  at.addGrant({ room, roomJoin: true, canPublish: true, canSubscribe: true, canPublishData: true });
  at.roomConfig = new RoomConfiguration({
    agents: [new RoomAgentDispatch({ agentName: process.env.MEERA_AGENT_NAME ?? "meera" })],
  });

  return Response.json({ token: await at.toJwt(), url, room });
}
