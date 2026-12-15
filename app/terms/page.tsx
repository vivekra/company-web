import { AI } from "@/lib/assistant";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = pageMeta({ title: "Terms of Use", description: `Terms for using the Talentegra website, the ${AI} AI assistant and enquiry services.`, path: "/terms" });

export default function Terms() {
  return (
    <Legal title="Terms of Use" path="/terms" updated="15 December 2026">
      <p>These terms apply to your use of the {SITE.name} website and the {AI} AI assistant. By using the website, you agree to them. Programme enrolment is covered by the written admission confirmation you receive before paying.</p>
      <h2>Programme information</h2>
      <p>We describe our programmes as accurately as we can. Curricula are reviewed by the trainer before each batch, so topics, tools and exam alignments may be updated. The fee, duration, format and batch dates that apply to you are those in your admission confirmation.</p>
      <h2>No guarantee of employment</h2>
      <p>{SITE.name} does not guarantee employment, salaries or certification exam results. Career information on this website describes typical roles for the skills a programme builds.</p>
      <h2>The {AI} AI assistant and AI mentors</h2>
      <p>{AI} and our AI mentors are artificial intelligence. They can make mistakes. Confirm important details, such as fees and dates, with an admissions counsellor. Do not share passwords, OTPs or payment details with them.</p>
      <h2>Payments</h2>
      <p>Fees are paid only through a secure Razorpay or Ippopay payment link sent by our admissions team. We never ask for payment through a QR code on this website, through chat or to a personal account. Refunds follow our <Link href="/refund-policy">Refund Policy</Link>.</p>
      <h2>Acceptable use</h2>
      <p>Don't misuse the website or {AI}: no attempts to break security, overload the service, submit false information or extract content automatically at scale.</p>
      <h2>Intellectual property</h2>
      <p>The content, curricula, design and Talentegra name and logo belong to {SITE.name}. You may share links to the website, but you may not copy its content for commercial use without permission.</p>
      <h2>Liability</h2>
      <p>The website is provided "as is". To the extent the law allows, {SITE.name} is not liable for indirect losses arising from use of the website.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts of Chennai have jurisdiction.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={SITE.emailHref}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>. See also our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
    </Legal>
  );
}
