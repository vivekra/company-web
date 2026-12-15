import { meeraKnowledge } from "@/lib/meera";

// The Meera LiveKit agent fetches this at start-up so it always answers from the website's content.
export const revalidate = 300;

export function GET() {
  return new Response(meeraKnowledge(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
