import type { MetadataRoute } from "next";
import { getArticles, getCategories, getProgrammes } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

const STATIC: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
  ["/", 1, "weekly"],
  ["/programmes", 0.9, "weekly"],
  ["/admissions", 0.9, "monthly"],
  ["/learning-experience", 0.7, "monthly"],
  ["/mentors", 0.7, "monthly"],
  ["/career-pathways", 0.7, "monthly"],
  ["/corporate-training", 0.8, "monthly"],
  ["/insights", 0.6, "weekly"],
  ["/about", 0.6, "yearly"],
  ["/faq", 0.7, "monthly"],
  ["/contact", 0.7, "yearly"],
  ["/brochure", 0.6, "monthly"],
  ["/ai-assistant", 0.5, "monthly"],
  ["/verify", 0.3, "yearly"],
  ["/privacy-policy", 0.2, "yearly"],
  ["/terms", 0.2, "yearly"],
  ["/refund-policy", 0.2, "yearly"],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programmes, categories, articles] = await Promise.all([getProgrammes(), getCategories(), getArticles()]);
  const now = new Date();
  return [
    ...STATIC.map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority })),
    ...programmes.map((p) => ({ url: absoluteUrl(`/programmes/${p.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...categories.map((c) => ({ url: absoluteUrl(`/categories/${c.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: new Date(a.published), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
