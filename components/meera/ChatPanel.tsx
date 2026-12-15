"use client";
import { AI } from "@/lib/assistant";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, Send, X } from "lucide-react";
import type { Room } from "livekit-client";
import { MEERA_LANGS, type MeeraLang } from "@/lib/meera";
import { LangPicker } from "./LangPicker";
import { MeeraMark } from "./MeeraMark";

type Msg = { id?: string; role: "user" | "assistant"; content: string; local?: boolean };

const SUGGESTIONS: Record<MeeraLang, string[]> = {
  en: ["Which programme suits me?", "How do the four modules work?", "What are the fees?", "Tell me about the AI inference course", "Please call me back"],
  ta: ["எனக்கு எந்த பயிற்சி பொருந்தும்?", "நான்கு தொகுதிகள் எப்படி?", "கட்டணம் எவ்வளவு?", "என்னை அழைக்கவும்"],
  hi: ["मेरे लिए कौन सा प्रोग्राम सही है?", "चार मॉड्यूल कैसे काम करते हैं?", "फ़ीस कितनी है?", "मुझे कॉल बैक करें"],
};
const CHAT_TOPIC = "lk.chat";
const REPLY_TOPIC = "lk.transcription";
const READY_TIMEOUT_MS = 12000;
const REPLY_TIMEOUT_MS = 30000;

/**
 * Text chat with the SAME LiveKit agent that answers voice calls. Typed messages go out on lk.chat and
 * replies stream back on lk.transcription. If LiveKit is not configured or the agent does not join,
 * the panel falls back to /api/chat.
 */
export function ChatPanel({ onClose, lang, setLang }: { onClose: () => void; lang: MeeraLang; setLang: (l: MeeraLang) => void }) {
  const greeting = (l: MeeraLang): Msg => ({ role: "assistant", local: true, content: MEERA_LANGS.find((x) => x.code === l)!.greeting });
  const [msgs, setMsgs] = useState<Msg[]>([greeting(lang)]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [live, setLive] = useState<"connecting" | "live" | "rest">("connecting");
  const log = useRef<HTMLDivElement>(null);
  const room = useRef<Room | null>(null);
  const ready = useRef<Promise<boolean> | null>(null);
  const replyTimer = useRef<number | undefined>(undefined);
  const started = msgs.some((m) => m.role === "user");

  useEffect(() => { const el = log.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, busy]);
  useEffect(() => { if (!started) setMsgs([greeting(lang)]); }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const connect = useCallback(async (l: MeeraLang): Promise<boolean> => {
    try {
      const r = await fetch("/api/livekit/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ mode: "text", lang: l, page: window.location.pathname }) });
      if (!r.ok) return false;
      const { token, url } = (await r.json()) as { token: string; url: string };
      const { Room, RoomEvent } = await import("livekit-client");
      const rm = new Room();
      room.current = rm;
      rm.registerTextStreamHandler(REPLY_TOPIC, async (reader, from) => {
        if (from.identity === rm.localParticipant.identity) return;
        window.clearTimeout(replyTimer.current);
        const id = reader.info.id;
        setMsgs((m) => [...m, { id, role: "assistant", content: "" }]);
        try {
          for await (const chunk of reader) setMsgs((m) => m.map((x) => (x.id === id ? { ...x, content: x.content + chunk } : x)));
        } finally {
          setBusy(false);
        }
      });
      const agentReady = new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => resolve(false), READY_TIMEOUT_MS);
        const check = () => {
          for (const p of rm.remoteParticipants.values()) {
            const s = p.attributes["lk.agent.state"];
            if (p.isAgent && s && s !== "initializing") { clearTimeout(timer); resolve(true); return; }
          }
        };
        rm.on(RoomEvent.ParticipantAttributesChanged, check);
        rm.on(RoomEvent.ParticipantConnected, check);
        rm.on(RoomEvent.Disconnected, () => { clearTimeout(timer); resolve(false); });
        check();
      });
      await rm.connect(url, token);
      return await agentReady;
    } catch {
      return false;
    }
  }, []);

  // Connect once, in the language chosen when the first message is sent.
  function ensureConnected() {
    if (!ready.current) {
      setLive("connecting");
      ready.current = connect(lang).then((ok) => {
        setLive(ok ? "live" : "rest");
        if (!ok) { room.current?.disconnect(); room.current = null; }
        return ok;
      });
    }
    return ready.current;
  }
  useEffect(() => () => { window.clearTimeout(replyTimer.current); room.current?.disconnect(); room.current = null; }, []);

  async function sendRest(next: Msg[]) {
    const payload = next.filter((m) => !m.local).slice(-20).map(({ role, content }) => ({ role, content }));
    const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: payload, lang }) });
    if (r.status === 503) throw new Error(`${AI} isn't switched on yet. Please call +91 99011 00221 or use the Contact page.`);
    if (r.status === 429) throw new Error("You're sending messages very quickly. Please wait a few minutes.");
    if (!r.ok) throw new Error("Something went wrong. Please try again, or use the Contact page.");
    const data = (await r.json()) as { reply: string };
    setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
    setBusy(false);
  }

  async function send(raw: string) {
    const content = raw.trim().slice(0, 1000);
    if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next);
    setText("");
    setErr("");
    setBusy(true);
    try {
      const ok = await ensureConnected();
      if (ok && room.current) {
        await room.current.localParticipant.sendText(content, { topic: CHAT_TOPIC });
        replyTimer.current = window.setTimeout(() => { setBusy(false); setErr(`${AI} didn't answer. Please try again, or use the Contact page.`); }, REPLY_TIMEOUT_MS);
        return;
      }
      await sendRest(next);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div role="dialog" aria-label={`Chat with ${AI}`} className="flex h-[34rem] max-h-[80vh] w-[min(24rem,calc(100vw-2rem))] animate-rise flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
      <div className="flex items-start gap-3 border-b border-line bg-navy p-4 text-white">
        <MeeraMark />
        <div className="flex-1">
          <p className="font-display font-bold">{AI} <span className="ml-1 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-semibold">AI assistant</span></p>
          <p className="text-[12px] leading-snug text-white/70">May be recorded to improve answers. Never share passwords or payment details.</p>
        </div>
        <button aria-label="Close chat" onClick={onClose} className="-mr-2 -mt-2 flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10"><X size={17} /></button>
      </div>
      <div className="border-b border-line p-2"><LangPicker value={lang} onChange={setLang} disabled={started} /></div>
      <div ref={log} className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite" aria-label="Conversation">
        {msgs.map((m, i) => (m.content || m.role === "user" ? (
          <div key={m.id ?? i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-[14px] leading-snug ${m.role === "user" ? "bg-brand text-white" : "bg-bg"}`}>{m.content}</p>
          </div>
        ) : null))}
        {busy && <p className="flex items-center gap-2 text-[13px] text-dim"><Loader2 size={15} className="animate-spin" aria-hidden /> {AI} is typing…</p>}
        {!started && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS[lang].map((s) => <button key={s} onClick={() => send(s)} className="min-h-[34px] rounded-full border border-line px-3 text-[12.5px] hover:bg-bg">{s}</button>)}
          </div>
        )}
        {err && <p role="alert" className="text-[13px] text-accent-dark">{err}</p>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="border-t border-line p-3">
        <div className="flex gap-2">
          <label htmlFor="meera-input" className="sr-only">Your message</label>
          <input id="meera-input" value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type your question…" autoComplete="off" className="field !min-h-[44px] flex-1" />
          <button disabled={busy || !text.trim()} aria-label="Send message" className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white disabled:opacity-50"><Send size={16} /></button>
        </div>
        <p className="mt-2 text-center text-[12px] text-dim">{started && live === "connecting" ? `Connecting to ${AI}… ` : ""}Prefer a person? <Link href="/admissions" onClick={onClose} className="underline">Book a consultation</Link></p>
      </form>
    </div>
  );
}
