"use client";
import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Send } from "lucide-react";
import { submitLead, type FormState } from "@/app/actions";
import { Turnstile } from "./Turnstile";

type Kind = "consultation" | "brochure" | "corporate" | "contact";
type Option = { slug: string; title: string };

const SUBMIT: Record<Kind, string> = {
  consultation: "Book my free consultation",
  brochure: "Send me the brochure",
  corporate: "Send corporate enquiry",
  contact: "Send message",
};

function Field({ label, name, error, children, hint }: { label: string; name: string; error?: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-[14px] font-semibold">{label}</label>
      {hint && <p className="text-[13px] text-dim">{hint}</p>}
      <div className="mt-1.5">{children}</div>
      {error && <p id={`${name}-error`} className="mt-1 text-[13px] font-medium text-accent-dark">{error}</p>}
    </div>
  );
}

export function LeadForm({ kind, programmes, defaultProgramme, compact = false }: { kind: Kind; programmes: Option[]; defaultProgramme?: string; compact?: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, { ok: false });
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const u: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const v = q.get(k) ?? sessionStorage.getItem(k);
      if (v) { u[k] = v; sessionStorage.setItem(k, v); }
    }
    setUtm(u);
  }, []);

  const e = state.errors ?? {};
  const input = (name: string) => `field ${e[name] ? "border-accent" : ""}`;
  const id = (n: string) => `${kind}-${n}`;
  const aria = (name: string) => (e[name] ? { "aria-invalid": true, "aria-describedby": `${id(name)}-error` } : {});

  return (
    <form action={action} noValidate className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      {Object.entries(utm).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div aria-hidden className="absolute left-[-10000px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Full name" name={id("fullName")} error={e.fullName}>
          <input id={id("fullName")} name="fullName" autoComplete="name" required className={input("fullName")} {...aria("fullName")} />
        </Field>
        <Field label="Email" name={id("email")} error={e.email}>
          <input id={id("email")} name="email" type="email" autoComplete="email" required className={input("email")} {...aria("email")} />
        </Field>
        <Field label={kind === "contact" ? "Phone (optional)" : "Phone or WhatsApp"} name={id("phone")} error={e.phone}>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" placeholder="+91" required={kind !== "contact"} className={input("phone")} {...aria("phone")} />
        </Field>
        {kind !== "contact" && (
          <Field label={kind === "brochure" ? "Programme" : "Programme of interest (optional)"} name={id("programme")} error={e.programme}>
            <select id={id("programme")} name="programme" defaultValue={defaultProgramme ?? ""} required={kind === "brochure"} className={input("programme")} {...aria("programme")}>
              <option value="">{kind === "brochure" ? "Choose a programme" : "Not sure yet"}</option>
              {programmes.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
            </select>
          </Field>
        )}
        {kind === "corporate" && (
          <>
            <Field label="Organisation" name={id("company")} error={e.company}>
              <input id={id("company")} name="company" autoComplete="organization" required className={input("company")} {...aria("company")} />
            </Field>
            <Field label="Team size" name={id("teamSize")} error={e.teamSize}>
              <select id={id("teamSize")} name="teamSize" defaultValue="" required className={input("teamSize")} {...aria("teamSize")}>
                <option value="">Choose</option>
                {["1-10", "11-25", "26-50", "51-100", "100+"].map((s) => <option key={s} value={s}>{s} people</option>)}
              </select>
            </Field>
          </>
        )}
        {kind === "consultation" && (
          <Field label="How should we contact you?" name={id("preferredContact")} error={e.preferredContact}>
            <select id={id("preferredContact")} name="preferredContact" defaultValue="phone" className="field">
              <option value="phone">Phone call</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </select>
          </Field>
        )}
      </div>

      {kind !== "brochure" && (
        <Field label={kind === "corporate" ? "Your team's goals" : kind === "contact" ? "Message" : "Anything we should know? (optional)"} name={id("message")} error={e.message}>
          <textarea id={id("message")} name="message" rows={compact ? 3 : 4} maxLength={2000} required={kind === "corporate" || kind === "contact"} className={input("message")} {...aria("message")} />
        </Field>
      )}

      <div>
        <label className="flex items-start gap-2.5 text-[14px] leading-snug">
          <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#5368B5]" {...aria("consent")} />
          <span>I agree that Talentegra may contact me about my enquiry by phone, WhatsApp or email, as described in the <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</span>
        </label>
        {e.consent && <p id={`${id("consent")}-error`} className="mt-1 text-[13px] font-medium text-accent-dark">{e.consent}</p>}
      </div>

      <Turnstile />

      {state.message && !state.ok && <p role="alert" className="rounded-lg bg-accent/10 px-4 py-3 text-[14px] font-medium text-accent-dark">{state.message}</p>}

      <button type="submit" disabled={pending} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
        {pending ? <Loader2 size={17} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
        {pending ? "Sending…" : SUBMIT[kind]}
      </button>
      <p className="text-[13px] text-dim">No payment is taken through this form. We never ask for card details or passwords.</p>
    </form>
  );
}
