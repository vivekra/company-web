"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { MAIN_NAV, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <>
      <div className="bg-navy text-[13px] text-white/80">
        <div className="container flex h-9 items-center justify-between gap-4">
          <p className="truncate">Premium Technology Academy, Chennai. Four modules, one capstone, every programme.</p>
          <div className="hidden shrink-0 items-center gap-5 sm:flex">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white"><Phone size={13} aria-hidden /> {SITE.phone}</a>
            <Link href="/contact" className="hover:text-white">Contact Admissions</Link>
            <Link href="/about" className="hidden hover:text-white md:inline">About Us</Link>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="container flex h-[68px] items-center gap-6">
          <Logo />
          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 whitespace-nowrap min-[1200px]:flex">
            {MAIN_NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
                className={`rounded-lg px-2.5 py-2 text-[14.5px] font-medium transition-colors hover:bg-brand-soft hover:text-brand-text ${active(n.href) ? "text-brand-text" : "text-ink"}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 min-[1200px]:ml-2">
            <Link href="/admissions" className="btn btn-primary hidden sm:inline-flex">Book a Consultation</Link>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line min-[1200px]:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-line bg-white min-[1200px]:hidden">
            <ul className="container py-3">
              {[...MAIN_NAV, { href: "/about", label: "About Us" }, { href: "/contact", label: "Contact Admissions" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={`flex min-h-[48px] items-center border-b border-line text-[16px] font-medium ${active(n.href) ? "text-brand-text" : ""}`}>{n.label}</Link>
                </li>
              ))}
              <li className="pt-4"><Link href="/admissions" className="btn btn-primary w-full">Book a Consultation</Link></li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
