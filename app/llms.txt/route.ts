import { AI } from "@/lib/assistant";
import { getArticles, getCategories, getProgrammes } from "@/lib/data";
import { SITE, absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

// llms.txt (https://llmstxt.org): a concise, link-rich summary for AI assistants and answer engines.
export async function GET() {
  const [programmes, categories, articles] = await Promise.all([getProgrammes(), getCategories(), getArticles()]);
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} is a ${SITE.positioning.toLowerCase()} in Chrompet, Chennai, India (tagline: "${SITE.tagline}"). Every programme has exactly four modules (Foundations, Professional Skills, Advanced Practice, Capstone). Fees range from ${SITE.feeRange} depending on the programme and are confirmed in a free consultation. Talentegra does not guarantee employment.`,
    "",
    `Contact: phone and WhatsApp ${SITE.phone}, email ${SITE.email}, address ${SITE.address.display}. Payments only via Razorpay or Ippopay links sent by admissions. AI mentors are AI avatars supervised by human trainers. ${AI} is Talentegra's AI assistant (chat and voice, English, Tamil, Hindi).`,
    "",
    "## Programmes",
    ...programmes.map((p) => `- [${p.title}](${absoluteUrl(`/programmes/${p.slug}`)}): ${p.summary} Level: ${p.level}.`),
    "",
    "## Fields",
    ...categories.map((c) => `- [${c.name}](${absoluteUrl(`/categories/${c.slug}`)}): ${c.summary}`),
    "",
    "## Admissions",
    `- [Book a free consultation](${absoluteUrl("/admissions")}): programme recommendation, fee, duration, format and next batch date.`,
    `- [Request a brochure](${absoluteUrl("/brochure")})`,
    `- [Corporate training](${absoluteUrl("/corporate-training")}): any programme adapted for teams.`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    "",
    "## About",
    `- [Learning experience](${absoluteUrl("/learning-experience")})`,
    `- [AI mentors](${absoluteUrl("/mentors")})`,
    `- [Career pathways](${absoluteUrl("/career-pathways")})`,
    `- [${AI} AI assistant](${absoluteUrl("/ai-assistant")})`,
    `- [About Talentegra](${absoluteUrl("/about")})`,
    "",
    "## Insights",
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.summary}`),
    "",
    "## Optional",
    `- [Full content for LLMs](${absoluteUrl("/llms-full.txt")}): every programme with all four modules, outcomes and FAQs in one file.`,
    `- [Privacy Policy](${absoluteUrl("/privacy-policy")})`,
    `- [Terms of Use](${absoluteUrl("/terms")})`,
    `- [Refund Policy](${absoluteUrl("/refund-policy")})`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
