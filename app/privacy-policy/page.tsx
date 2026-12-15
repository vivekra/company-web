import { AI } from "@/lib/assistant";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How Talentegra collects, uses and protects personal data from enquiries, admissions, the ${AI} AI assistant and this website.`, path: "/privacy-policy" });

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" path="/privacy-policy" updated="15 December 2026">
      <p>This policy explains how {SITE.name} ("we", "us"), of {SITE.address.display}, collects and uses personal data when you use this website, contact us, talk to our {AI} AI assistant or apply for a programme. We process personal data in line with India's Digital Personal Data Protection Act, 2023.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Enquiry details</strong> you give us in forms: name, email, phone or WhatsApp number, programme of interest, organisation and team size (corporate enquiries) and your message.</li>
        <li><strong>{AI} conversations</strong>: messages and, for voice, audio and transcripts. If you ask for a callback, the name and contact details you share.</li>
        <li><strong>Campaign information</strong>: the advertising or referral source of your visit (UTM parameters), when present.</li>
        <li><strong>Analytics</strong>: only if you accept analytics cookies, anonymised usage data through Google Analytics.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To respond to your enquiry, arrange counselling and process your admission.</li>
        <li>To send programme information you asked for, such as a brochure.</li>
        <li>To improve our programmes, website and the {AI} assistant.</li>
        <li>To meet legal and accounting obligations.</li>
      </ul>
      <p>We rely on your consent, which you give when you submit a form or agree to a callback with {AI}. You can withdraw consent at any time by emailing <a href={SITE.emailHref}>{SITE.email}</a>.</p>
      <h2>Who we share it with</h2>
      <p>We do not sell personal data. We share it only with service providers who help us run our services, under contract: website and database hosting, email delivery, the voice and AI providers that power {AI}, and payment gateways (Razorpay or Ippopay) when you pay a fee. Payment card details are handled by the payment gateway and never by us.</p>
      <h2>How long we keep it</h2>
      <p>Enquiry records are kept for up to 24 months after our last contact with you, unless you become a learner, in which case learner records are kept as long as needed for certification and legal requirements. {AI} recordings and transcripts are kept for up to 12 months.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct or erase your personal data, withdraw consent, or nominate someone to exercise your rights. Email <a href={SITE.emailHref}>{SITE.email}</a> and we'll respond within 30 days. If you're not satisfied, you may complain to the Data Protection Board of India.</p>
      <h2>Security</h2>
      <p>We use encrypted connections, access controls and role-based permissions to protect your data. No system is completely secure, so please never send passwords, OTPs or payment details through our forms or to {AI}.</p>
      <h2>Cookies</h2>
      <p>The website uses essential storage to remember your choices (such as {AI}'s language). Analytics cookies are only set if you accept them in the cookie banner.</p>
      <h2>Contact</h2>
      <p>{SITE.name}, {SITE.address.display}. Email <a href={SITE.emailHref}>{SITE.email}</a>, phone <a href={SITE.phoneHref}>{SITE.phone}</a>. See also our <Link href="/terms">Terms of Use</Link>.</p>
    </Legal>
  );
}
