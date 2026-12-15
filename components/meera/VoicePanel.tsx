"use client";
import { AI } from "@/lib/assistant";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Loader2, Mic, X } from "lucide-react";
import type { MeeraLang } from "@/lib/meera";
import { LangPicker } from "./LangPicker";
import { MeeraMark } from "./MeeraMark";

// LiveKit is only downloaded once a visitor starts a call.
const VoiceSession = dynamic(() => import("./VoiceSession"), { ssr: false });

const SUGGESTIONS = ["Which programme suits a fresher?", "How do the four modules work?", "What does the AI inference course cover?", "Can someone call me back?"];

type Phase = "idle" | "loading" | "live" | "error";

export function VoicePanel({ onClose, autoStart = false, lang, setLang }: { onClose: () => void; autoStart?: boolean; lang: MeeraLang; setLang: (l: MeeraLang) => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [conn, setConn] = useState<{ token: string; url: string } | null>(null);
  const [err, setErr] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (autoStart && !started.current) { started.current = true; void start(); }
  }, [autoStart]); // eslint-disable-line react-hooks/exhaustive-deps

  async function start() {
    setPhase("loading");
    setErr("");
    try {
      const r = await fetch("/api/livekit/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ mode: "voice", lang, page: window.location.pathname }) });
      if (r.status === 503) throw new Error("The voice assistant isn't switched on yet. Please call +91 99011 00221 or use the Contact page.");
      if (r.status === 429) throw new Error("Too many calls from this connection. Please try again in a few minutes.");
      if (!r.ok) throw new Error("Couldn't start the call. Please try again.");
      setConn(await r.json());
      setPhase("live");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setPhase("error");
    }
  }
  const end = () => { setConn(null); setPhase("idle"); };

  return (
    <div role="dialog" aria-label={`Talk to ${AI}`} className="w-[min(22rem,calc(100vw-2rem))] animate-rise rounded-2xl border border-line bg-white p-5 shadow-2xl">
      <div className="flex items-start gap-3">
        <MeeraMark />
        <div className="flex-1">
          <p className="font-display font-bold">Talk to {AI} <span className="ml-1 rounded bg-brand-soft px-1.5 py-0.5 text-[11px] font-semibold text-brand-text">AI</span></p>
          <p className="text-[13px] text-dim">Voice assistant in English, Tamil and Hindi.</p>
        </div>
        <button aria-label="Close voice assistant" onClick={() => { end(); onClose(); }} className="-mr-2 -mt-2 flex h-10 w-10 items-center justify-center rounded-lg hover:bg-bg"><X size={17} /></button>
      </div>
      <div className="mt-4">
        {phase === "live" && conn ? (
          <VoiceSession token={conn.token} url={conn.url} onEnd={end} />
        ) : (
          <>
            <LangPicker value={lang} onChange={setLang} disabled={phase === "loading"} />
            <button onClick={start} disabled={phase === "loading"} className="btn btn-primary mt-3 w-full disabled:opacity-60">
              {phase === "loading" ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Mic size={16} aria-hidden />}
              {phase === "loading" ? "Connecting…" : "Start voice chat"}
            </button>
            {err && <p role="alert" className="mt-3 text-[13px] text-accent-dark">{err}</p>}
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-wider text-dim">Try asking</p>
            <ul className="mt-2 space-y-1 text-[14px] text-dim">{SUGGESTIONS.map((s) => <li key={s}>“{s}”</li>)}</ul>
            <p className="mt-4 rounded-lg bg-bg p-3 text-[12.5px] text-dim">Uses your microphone. {AI} is an AI, and calls may be recorded to improve answers. Please don't share passwords or payment details.</p>
          </>
        )}
      </div>
    </div>
  );
}
