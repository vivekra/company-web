import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = pageMeta({ title: "Refund Policy", description: "How refunds work for Talentegra programme fees paid through Razorpay or Ippopay payment links.", path: "/refund-policy" });

export default function Refund() {
  return (
    <Legal title="Refund Policy" path="/refund-policy" updated="15 December 2026">
      <p>This policy explains how refunds work for programme fees paid to {SITE.name}.</p>
      <h2>Before you pay</h2>
      <p>Your admission confirmation states the programme fee, the batch start date and the refund terms that apply to your batch. Please read them before you pay, and ask your counsellor if anything is unclear. Fees are paid only through a secure Razorpay or Ippopay payment link sent by our admissions team.</p>
      <h2>If we cancel or reschedule a batch</h2>
      <p>If {SITE.name} cancels a batch, you can choose a full refund of the fee you paid or a place in another batch. If we move the start date and the new date doesn't suit you, you can ask for a full refund.</p>
      <h2>If you withdraw</h2>
      <p>If you decide to withdraw, email <a href={SITE.emailHref}>{SITE.email}</a> with your name, programme and payment reference. Any refund is calculated according to the refund terms in your admission confirmation.</p>
      <h2>How refunds are paid</h2>
      <p>Approved refunds are paid back to the original payment method through the same payment gateway. Banks usually take 5 to 10 working days to show the credit after we process it.</p>
      <h2>Certification exam fees</h2>
      <p>Fees for third-party certification exams are paid to the exam provider and are covered by that provider's own policy.</p>
      <h2>Contact</h2>
      <p>Email <a href={SITE.emailHref}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
    </Legal>
  );
}
