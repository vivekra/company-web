"use client";
import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";

/** GA4 loads only after the visitor accepts analytics cookies, and only when NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const [consent, setConsent] = useState<"unknown" | "yes" | "no">("unknown");
  useEffect(() => {
    const v = localStorage.getItem("analytics-consent");
    setConsent(v === "yes" || v === "no" ? v : "unknown");
  }, []);
  if (!id) return null;
  const choose = (v: "yes" | "no") => { localStorage.setItem("analytics-consent", v); setConsent(v); };
  return (
    <>
      {consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === "unknown" && (
        <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-xl sm:bottom-6 sm:left-6 sm:right-auto">
          <p className="text-[14.5px]">We'd like to use analytics cookies to understand how the site is used. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => choose("yes")} className="btn btn-primary !min-h-[40px]">Accept</button>
            <button onClick={() => choose("no")} className="btn btn-ghost !min-h-[40px]">Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
