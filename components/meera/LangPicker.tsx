"use client";
import { MEERA_LANGS, type MeeraLang } from "@/lib/meera";

export function LangPicker({ value, onChange, disabled }: { value: MeeraLang; onChange: (l: MeeraLang) => void; disabled?: boolean }) {
  return (
    <div role="radiogroup" aria-label="Language" className="flex gap-1 rounded-lg bg-bg p-1">
      {MEERA_LANGS.map((l) => (
        <button key={l.code} role="radio" aria-checked={value === l.code} disabled={disabled} onClick={() => onChange(l.code)}
          className={`min-h-[32px] flex-1 rounded-md px-2 text-[13px] font-semibold disabled:opacity-60 ${value === l.code ? "bg-white text-brand-text shadow-sm" : "text-dim"}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}
