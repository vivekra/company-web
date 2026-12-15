"use client";
import { AI } from "@/lib/assistant";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, CalendarCheck, MessageSquare, Mic, X } from "lucide-react";
import type { MeeraLang } from "@/lib/meera";
import { ChatPanel } from "./ChatPanel";
import { VoicePanel } from "./VoicePanel";
import { MeeraMark } from "./MeeraMark";

/** Floating "Ask Meera" launcher for chat and voice. Other components open it with
 *  window.dispatchEvent(new Event("meera:open-chat" | "meera:open-voice")). */
export function MeeraLauncher() {
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [voice, setVoice] = useState(false);
  const [voiceAuto, setVoiceAuto] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [lang, setLang] = useState<MeeraLang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("meera-lang");
    if (saved === "ta" || saved === "hi" || saved === "en") setLang(saved);
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const openChat = () => { setVoice(false); setMenu(false); setChat(true); };
    const openVoice = () => { setChat(false); setMenu(false); setVoiceAuto(false); setVoice(true); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", esc);
    window.addEventListener("meera:open-chat", openChat);
    window.addEventListener("meera:open-voice", openVoice);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", esc);
      window.removeEventListener("meera:open-chat", openChat);
      window.removeEventListener("meera:open-voice", openVoice);
    };
  }, []);
  const changeLang = (l: MeeraLang) => { setLang(l); localStorage.setItem("meera-lang", l); };
  const row = "flex min-h-[46px] w-full items-center gap-2.5 rounded-lg px-3 text-[15px] font-medium hover:bg-bg";

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {voice && <VoicePanel autoStart={voiceAuto} lang={lang} setLang={changeLang} onClose={() => { setVoice(false); setVoiceAuto(false); }} />}
      {chat && <ChatPanel lang={lang} setLang={changeLang} onClose={() => setChat(false)} />}
      {menu && !chat && !voice && (
        <div role="dialog" aria-label={`Ask ${AI}`} className="w-72 animate-rise rounded-2xl border border-line bg-white p-4 shadow-xl">
          <div className="flex items-center gap-3"><MeeraMark size={36} /><div><p className="font-display font-bold">Hi, I'm {AI}</p><p className="text-[13px] text-dim">Talentegra's AI assistant</p></div></div>
          <ul className="mt-3 space-y-1">
            <li><button onClick={() => { setMenu(false); setChat(true); }} className={`${row} bg-brand-soft`}><MessageSquare size={17} className="text-brand-text" aria-hidden /> Chat with {AI}</button></li>
            <li><button onClick={() => { setMenu(false); setVoiceAuto(false); setVoice(true); }} className={`${row} bg-brand-soft`}><Mic size={17} className="text-brand-text" aria-hidden /> Talk to {AI}</button></li>
            <li><Link href="/admissions" onClick={() => setMenu(false)} className={row}><CalendarCheck size={17} className="text-brand-text" aria-hidden /> Book a consultation</Link></li>
          </ul>
          <p className="mt-2 text-[12px] text-dim">English · தமிழ் · हिन्दी</p>
        </div>
      )}
      <div className="flex items-center gap-3">
        {showTop && (
          <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white shadow-md hover:bg-bg"><ArrowUp size={19} /></button>
        )}
        <button aria-label={menu ? `Close ${AI} menu` : `Ask ${AI}, AI assistant`} aria-expanded={menu} onClick={() => { setChat(false); setVoice(false); setMenu(!menu); }}
          className="flex h-14 items-center gap-2 rounded-full bg-navy p-2 font-semibold sm:pr-5 text-white shadow-xl hover:bg-navy-2">
          {menu ? <span className="flex h-10 w-10 items-center justify-center"><X size={20} /></span> : <MeeraMark size={40} />}
          <span className="hidden text-[15px] sm:inline">Ask {AI}</span>
        </button>
      </div>
    </div>
  );
}
