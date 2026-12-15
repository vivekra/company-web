"use client";
import type { ReactNode } from "react";

export function OpenMeera({ mode = "chat", className = "btn btn-ghost", children }: { mode?: "chat" | "voice"; className?: string; children: ReactNode }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(`meera:open-${mode}`))}>{children}</button>;
}
