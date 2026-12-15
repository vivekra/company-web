import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PageHero, Section } from "@/components/ui";

export const metadata = pageMeta({ title: "Verify a Certificate", description: "Check that a Talentegra certificate is genuine by entering its certificate ID, or by scanning the QR code on the certificate.", path: "/verify" });

async function lookup(form: FormData) {
  "use server";
  const id = String(form.get("id") ?? "").trim().replace(/[^A-Za-z0-9-]/g, "").slice(0, 40);
  if (id) redirect(`/verify/${encodeURIComponent(id)}`);
  redirect("/verify");
}

export default function Verify() {
  return (
    <>
      <PageHero crumbs={[{ href: "/verify", label: "Verify a Certificate" }]} eyebrow="Certificate verification" title="Verify a Talentegra certificate" intro="Employers and learners can confirm that a certificate is genuine. Enter the certificate ID printed on it, or scan its QR code." />
      <Section tone="bg">
        <form action={lookup} className="card flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1">
            <span className="block text-[14px] font-semibold">Certificate ID</span>
            <input name="id" required maxLength={40} pattern="[A-Za-z0-9-]+" placeholder="e.g. TG-2027-000123" className="field mt-1.5" />
          </label>
          <button className="btn btn-primary"><ShieldCheck size={17} aria-hidden /> Verify</button>
        </form>
      </Section>
    </>
  );
}
