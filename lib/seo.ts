import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

export function pageMeta({ title, description, path, keywords, type = "website" }: { title: string; description: string; path: string; keywords?: string[]; type?: "website" | "article" }): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${SITE.name}`, description, url, siteName: SITE.name, type, locale: "en_IN", images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: `${SITE.name}: ${SITE.positioning}` }] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [absoluteUrl("/og.png")] },
  };
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": absoluteUrl("/#organization"),
  name: SITE.name,
  slogan: SITE.tagline,
  description: SITE.description,
  url: SITE.url,
  logo: absoluteUrl("/brand/talentegra.svg"),
  image: absoluteUrl("/og.png"),
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: `${SITE.address.locality}, ${SITE.address.city}`,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: "IN",
  contactPoint: [{ "@type": "ContactPoint", telephone: SITE.phone, email: SITE.email, contactType: "admissions", availableLanguage: ["English", "Tamil", "Hindi"] }],
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: SITE.name,
  url: SITE.url,
  publisher: { "@id": absoluteUrl("/#organization") },
  inLanguage: "en-IN",
  potentialAction: { "@type": "SearchAction", target: `${SITE.url}/programmes?q={search_term_string}`, "query-input": "required name=search_term_string" },
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
