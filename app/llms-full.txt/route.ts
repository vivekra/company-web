import { meeraKnowledge } from "@/lib/meera";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

/** Full plain-text content (programmes with all modules, FAQs, mentors) for AI answer engines. */
export async function GET() {
  const body = `# ${SITE.name}: full programme information\n\nSource: ${SITE.url}. Curricula are reviewed by the trainer before each batch.\n\n${meeraKnowledge()}\n`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
