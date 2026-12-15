import { cache } from "react";
import { publicClient } from "./supabase/public";
import { ARTICLES, CATEGORIES, FAQS, MENTORS, PROGRAMMES, STAGES, type Article, type Category, type Faq, type Mentor, type Module, type Programme } from "./content";

// The website's "programmes" are single-subject courses in the shared schema (table `courses`).
// Reads published content from Supabase when it is configured, otherwise from lib/content.ts.
// Pages revalidate every few minutes, so edits published in the admin CMS appear without a redeploy.

type ProgrammeRow = {
  slug: string;
  title: string;
  short_title: string;
  status: Programme["status"];
  curriculum_status: Programme["curriculumStatus"];
  flagship: boolean;
  level: string;
  audience: string;
  summary: string;
  description: string;
  certification: string;
  outcomes: string[];
  career_roles: string[];
  lab_note: string | null;
  fee_inr: number | string | null;
  duration: string | null;
  formats: string[];
  keywords: string[];
  categories: { slug: string } | null;
  course_modules: { position: number; title: string; topics: string[] | string; practical: string; tools: string[] | string }[];
};

// TACRM's schema stores topics and tools as text[]; the site shows them as comma-separated text.
const list = (v: string[] | string | null) => (Array.isArray(v) ? v.join(", ") : v ?? "");

function mapProgramme(r: ProgrammeRow): Programme | null {
  const mods = [...(r.course_modules ?? [])].sort((a, b) => a.position - b.position);
  if (mods.length !== 4 || !r.categories) return null; // never show a programme without all four modules
  return {
    slug: r.slug,
    title: r.title,
    shortTitle: r.short_title,
    category: r.categories.slug,
    status: r.status,
    curriculumStatus: r.curriculum_status,
    flagship: r.flagship,
    level: r.level,
    audience: r.audience,
    summary: r.summary,
    description: r.description,
    certification: r.certification,
    outcomes: r.outcomes ?? [],
    careerRoles: r.career_roles ?? [],
    labNote: r.lab_note ?? undefined,
    feeInr: r.fee_inr === null ? null : Number(r.fee_inr),
    duration: r.duration,
    formats: r.formats ?? [],
    keywords: r.keywords ?? [],
    modules: mods.map((x) => ({
      position: x.position as Module["position"],
      stage: STAGES[x.position - 1],
      title: x.title,
      topics: list(x.topics),
      practical: x.practical,
      tools: list(x.tools),
    })) as Programme["modules"],
  };
}

export const getProgrammes = cache(async (): Promise<Programme[]> => {
  const db = publicClient();
  if (db) {
    const { data, error } = await db
      .from("courses")
      .select("*, categories(slug), course_modules(position,title,topics,practical,tools)")
      .eq("status", "published")
      .order("position");
    if (!error && data && data.length) {
      const list = (data as unknown as ProgrammeRow[]).map(mapProgramme).filter((p): p is Programme => p !== null);
      if (list.length) return list;
    }
    if (error) console.error("[data] programmes fallback to seed content:", error.message);
  }
  return PROGRAMMES.filter((p) => p.status === "published");
});

export const getProgrammeBySlug = cache(async (slug: string) => (await getProgrammes()).find((p) => p.slug === slug));

export const getCategories = cache(async (): Promise<Category[]> => {
  const db = publicClient();
  if (db) {
    const { data, error } = await db.from("categories").select("slug,name,summary,parent:parent_id(slug)").order("position");
    if (!error && data?.length) {
      return (data as unknown as { slug: string; name: string; summary: string; parent: { slug: string } | null }[]).map((c) => ({
        slug: c.slug,
        name: c.name,
        summary: c.summary,
        parent: c.parent?.slug,
      }));
    }
  }
  return CATEGORIES;
});

export const getMentors = cache(async (): Promise<Mentor[]> => MENTORS);
export const getFaqs = cache(async (): Promise<Faq[]> => FAQS);
export const getArticles = cache(async (): Promise<Article[]> => ARTICLES);

export type Batch = { programmeSlug: string; startsOn: string; format: string | null };

/** Next published batch per programme, from TACRM's batches table. Empty until TACRM publishes batches. */
export const getUpcomingBatches = cache(async (): Promise<Batch[]> => {
  const db = publicClient();
  if (!db) return [];
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await db
    .from("public_upcoming_batches")
    .select("programme_slug,starts_on,format")
    .eq("kind", "course")
    .gte("starts_on", today)
    .order("starts_on");
  if (error || !data) return [];
  return data.map((b: { programme_slug: string; starts_on: string; format: string | null }) => ({ programmeSlug: b.programme_slug, startsOn: b.starts_on, format: b.format }));
});

export async function nextBatchFor(slug: string) {
  return (await getUpcomingBatches()).find((b) => b.programmeSlug === slug) ?? null;
}
