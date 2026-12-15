import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { absoluteUrl } from "@/lib/site";

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-[13px] text-white/70">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight size={13} aria-hidden />}
              {i === all.length - 1 ? <span aria-current="page" className="text-white">{c.label}</span> : <Link href={c.href} className="hover:text-white">{c.label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow?: string; title: string; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand/25 blur-3xl" />
      <div className="container relative py-14 md:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-8 text-[#9fb0ec]">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl font-display text-[34px] font-extrabold leading-[1.12] md:text-[50px]">{title}</h1>
        {intro && <div className="mt-5 max-w-3xl text-[17px] leading-relaxed text-white/80 md:text-[19px]">{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, intro, children, tone = "white", className = "" }: { id?: string; eyebrow?: string; title?: string; intro?: ReactNode; children: ReactNode; tone?: "white" | "bg" | "navy"; className?: string }) {
  const bg = tone === "navy" ? "bg-navy-2 text-white" : tone === "bg" ? "bg-bg" : "bg-white";
  return (
    <section id={id} className={`${bg} py-16 md:py-20 ${className}`}>
      <div className="container">
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && <p className={`eyebrow ${tone === "navy" ? "text-[#9fb0ec]" : "text-accent"}`}>{eyebrow}</p>}
            {title && <h2 className="mt-2 font-display text-[28px] font-extrabold leading-[1.15] md:text-[38px]">{title}</h2>}
            {intro && <div className={`mt-4 text-[17px] leading-relaxed ${tone === "navy" ? "text-white/75" : "text-dim"}`}>{intro}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Talk to an admissions counsellor", text = "Get a programme recommendation, the fee, the duration and the next batch date in one free consultation.", primary = { href: "/admissions", label: "Book a Consultation" }, secondary = { href: "/programmes", label: "Explore Programmes" } }: { title?: string; text?: string; primary?: Crumb; secondary?: Crumb }) {
  return (
    <section className="bg-white py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-12 text-white md:px-12">
          <div aria-hidden className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-[28px] font-extrabold leading-tight md:text-[34px]">{title}</h2>
              <p className="mt-3 text-[17px] text-white/80">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={primary.href} className="btn btn-accent">{primary.label} <ArrowRight size={17} aria-hidden /></Link>
              <Link href={secondary.href} className="btn btn-outline-light">{secondary.label}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pill({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "accent" | "muted" }) {
  const c = tone === "accent" ? "bg-accent/10 text-accent-dark" : tone === "muted" ? "bg-bg text-dim" : "bg-brand-soft text-brand-text";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-semibold ${c}`}>{children}</span>;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose-t">{children}</div>;
}
