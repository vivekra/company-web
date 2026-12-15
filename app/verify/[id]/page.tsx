import Link from "next/link";
import type { Metadata } from "next";
import { BadgeCheck, CircleAlert } from "lucide-react";
import { publicClient } from "@/lib/supabase/public";
import { PageHero, Section } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Certificate verification", robots: { index: false, follow: false } };

type Cert = { public_id: string; student_name: string; programme: string; issued_on: string; completed_on: string | null; enrolment_no?: string | null; modules?: string[]; status: "valid" | "revoked" };

/** Reads through TACRM's security-definer function verify_certificate(p_public_id), which returns a jsonb object, or null when the id is unknown. */
async function find(id: string): Promise<Cert | null> {
  const db = publicClient();
  if (!db || !/^[A-Za-z0-9-]{4,40}$/.test(id)) return null;
  const { data, error } = await db.rpc("verify_certificate", { p_public_id: id });
  if (error || !data) return null;
  return data as Cert;
}

export default async function VerifyResult({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cert = await find(decodeURIComponent(id));
  return (
    <>
      <PageHero crumbs={[{ href: "/verify", label: "Verify a Certificate" }, { href: `/verify/${id}`, label: "Result" }]} title="Certificate verification" />
      <Section tone="bg">
        <div className="card max-w-2xl">
          {cert && cert.status === "valid" ? (
            <>
              <p className="flex items-center gap-2 font-display text-[22px] font-extrabold text-brand-text"><BadgeCheck size={26} aria-hidden /> Valid certificate</p>
              <dl className="mt-5 grid grid-cols-[140px_1fr] gap-y-2 text-[15.5px]">
                <dt className="text-dim">Certificate ID</dt><dd className="font-semibold">{cert.public_id}</dd>
                <dt className="text-dim">Awarded to</dt><dd className="font-semibold">{cert.student_name}</dd>
                <dt className="text-dim">Programme</dt><dd className="font-semibold">{cert.programme}</dd>
                {cert.completed_on && <><dt className="text-dim">Completed on</dt><dd className="font-semibold">{new Date(cert.completed_on).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</dd></>}
                {cert.enrolment_no && <><dt className="text-dim">Enrolment no.</dt><dd className="font-semibold">{cert.enrolment_no}</dd></>}
                <dt className="text-dim">Issued on</dt><dd className="font-semibold">{new Date(cert.issued_on).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</dd>
              </dl>
              {cert.modules && cert.modules.length > 0 && (
                <div className="mt-5"><p className="text-[14px] text-dim">Modules completed</p><ol className="mt-1 list-decimal pl-5 text-[15px]">{cert.modules.map((m) => <li key={m}>{m}</li>)}</ol></div>
              )}
            </>
          ) : (
            <>
              <p className="flex items-center gap-2 font-display text-[22px] font-extrabold text-accent-dark"><CircleAlert size={26} aria-hidden /> {cert?.status === "revoked" ? "This certificate has been revoked" : "No valid certificate found"}</p>
              <p className="mt-3 text-[15.5px] text-dim">We couldn't confirm a valid certificate with the ID <strong className="text-ink">{decodeURIComponent(id)}</strong>. Check the ID and try again, or email enquiry@talentegra.com and we'll confirm it for you.</p>
            </>
          )}
          <Link href="/verify" className="btn btn-ghost mt-6">Check another certificate</Link>
        </div>
      </Section>
    </>
  );
}
