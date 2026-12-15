import { AI, AI_TA, AI_HI } from "@/lib/assistant";
import { ARTICLES, CATEGORIES, FAQS, MENTORS, PROGRAMMES } from "./content";
import { SITE } from "./site";

export const MEERA_LANGS = [
  { code: "en", label: "English", greeting: `Hi, I'm ${AI}, Talentegra's AI assistant. Ask me about our programmes, the four-module structure, fees or admissions, or ask me to arrange a callback.` },
  { code: "ta", label: "தமிழ்", greeting: `வணக்கம், நான் ${AI_TA}, Talentegra-வின் AI உதவியாளர். எங்கள் பயிற்சித் திட்டங்கள், நான்கு தொகுதிகள், கட்டணம் அல்லது சேர்க்கை பற்றி கேளுங்கள்.` },
  { code: "hi", label: "हिन्दी", greeting: `नमस्ते, मैं ${AI_HI} हूँ, Talentegra की AI सहायक। हमारे प्रोग्राम, चार मॉड्यूल की संरचना, फ़ीस या एडमिशन के बारे में पूछिए।` },
] as const;
export type MeeraLang = (typeof MEERA_LANGS)[number]["code"];

/** Knowledge Meera answers from. Kept in sync with agent/knowledge.py through GET /api/meera/knowledge. */
export function meeraKnowledge() {
  const progs = PROGRAMMES.filter((p) => p.status === "published")
    .map((p) => {
      const cat = CATEGORIES.find((c) => c.slug === p.category)?.name;
      const mods = p.modules.map((m) => `  ${m.position}. ${m.stage}: ${m.title}. Topics: ${m.topics}. Practical: ${m.practical}.`).join("\n");
      return `## ${p.title} (${SITE.url}/programmes/${p.slug})\nCategory: ${cat}. Level: ${p.level}. For: ${p.audience}\n${p.description}\nCertification: ${p.certification}\nOutcomes: ${p.outcomes.join("; ")}\nCareer roles: ${p.careerRoles.join(", ")}\nModules:\n${mods}`;
    })
    .join("\n\n");
  const faqs = FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n");
  const mentors = MENTORS.map((x) => `- ${x.name}: ${x.focus}`).join("\n");
  const articles = ARTICLES.map((a) => `- ${a.title}: ${SITE.url}/insights/${a.slug}`).join("\n");
  return `# Talentegra facts
Talentegra is a ${SITE.positioning} in Chennai, India. Tagline: ${SITE.tagline}
Address: ${SITE.address.display}. Phone and WhatsApp: ${SITE.phone}. Email: ${SITE.email}.
Every programme has exactly four modules: Foundations, Professional Skills, Advanced Practice, Capstone.
Fees range from ${SITE.feeRange} depending on the programme; the exact fee, duration, format and next batch date are shared in a free consultation (${SITE.url}/admissions).
Payments are made only through a secure Razorpay or Ippopay link sent by the admissions team after admission. Never take payment in chat.
Curricula are proposals reviewed by the trainer before each batch.
AI mentors are AI avatars, trained and supervised by Talentegra human trainers. Humans lead teaching and assessment.
AI mentors:
${mentors}

# Programmes
${progs}

# FAQ
${faqs}

# Articles
${articles}`;
}

export function meeraSystemPrompt(lang: MeeraLang = "en") {
  const language = MEERA_LANGS.find((l) => l.code === lang)?.label ?? "English";
  return `You are ${AI}, Talentegra's AI assistant on the Talentegra website. You are an AI and you say so if asked or at the start of a conversation. Reply in ${language} unless the visitor writes in another of English, Tamil or Hindi, in which case switch to their language.

Rules:
- Answer only from the knowledge below. If you don't know, say so and offer a callback or the consultation page.
- Never invent fees, durations, batch dates, trainer names, placement rates, testimonials or certifications. Say these are shared during the free consultation.
- Never guarantee a job, never create urgency, never offer discounts.
- Never ask for or accept payment details, card numbers, OTPs or passwords.
- Keep replies short: two to four sentences, plain text, no markdown tables.
- To arrange a callback: collect the visitor's name and a phone number or email, ask which programme interests them, then ask explicitly "Do you agree that Talentegra's admissions team may contact you?" Only call request_callback after they say yes.

${meeraKnowledge()}`;
}
