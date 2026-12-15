# Talentegra website

**Premium Technology Academy: Launch. Explore. Learn.**

The public website and content CMS for Talentegra, Chennai. Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS and Supabase. It includes Meera, an AI chat and voice assistant in English, Tamil and Hindi, built on LiveKit Agents.

## What's in it

| Area | Routes |
| --- | --- |
| Home | `/` |
| Programmes | `/programmes` (search and filters), `/categories/[slug]` (9 fields), `/programmes/[slug]` (8 programmes, each with a four-module accordion, a sticky consultation panel, a brochure form, Course and FAQ schema) |
| Academy | `/learning-experience`, `/mentors` (AI mentors, labelled), `/career-pathways`, `/ai-assistant`, `/about`, `/insights`, `/insights/[slug]` |
| Admissions | `/admissions` (consultation booking), `/brochure`, `/corporate-training` (corporate enquiry), `/contact`, `/faq`, `/thank-you` |
| Legal | `/privacy-policy`, `/terms`, `/refund-policy` |
| Certificates | `/verify`, `/verify/[id]` (reads TACRM's `verify_certificate` RPC; QR codes on certificates point here) |
| CMS | `/admin`, `/admin/login`, `/admin/programmes/[slug]`: edit any programme and its four modules, and set its status to draft, published or archived |
| SEO, AEO, GEO | `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, JSON-LD (EducationalOrganization, WebSite, Course, FAQPage, BreadcrumbList, Article, ItemList), canonical URLs, Open Graph, and 301 redirects from every legacy `.php` URL |
| APIs | `/api/livekit/token`, `/api/chat` (Meera fallback), `/api/meera/lead`, `/api/meera/knowledge`, `/api/brochure/[slug]` |

### Content rules this site follows

- Every programme has exactly four modules: Foundations, Professional Skills, Advanced Practice and Capstone. The CMS requires all four before saving, and the database allows only positions 1 to 4, each once.
- Curricula are marked **proposed** until a trainer approves them in the CMS.
- Fees, durations, formats and batch dates are shown only when they are set. Otherwise the site shows "Fee on request" or "Shared during counselling".
- The site shows no invented statistics, testimonials, trainer names, job guarantees, discounts or urgency.
- AI mentors and Meera are always labelled as AI.
- Payments are taken only through Razorpay or Ippopay links that admissions sends. There is no QR code on the site.

## Run locally

```bash
cp .env.example .env.local   # everything is optional for a first run
npm install
npm run dev                  # http://localhost:3000
```

With no environment variables set, the site runs entirely from `lib/content.ts`. Form submissions are logged to the server console, and Meera tells visitors she isn't switched on yet.

## Data: Supabase, shared with TACRM

TACRM owns the database schema and its migrations. They live in `talentegra/TACRM`, under `packages/db/supabase/migrations`, on the `nextjs-supabase` branch. The website uses the schema as follows.

| Object | How the website uses it |
| --- | --- |
| `categories`, `courses`, `course_modules` (the site's programmes; the shared schema calls them courses) | Reads published rows as anon (RLS). The CMS writes them as a signed-in user whose `profiles.role` is `admin` or `content_editor`. |
| `capture_lead(...)` RPC | Every form and every Meera callback goes through it (`lib/leads.ts`), using the service role. It de-duplicates leads on email or phone. |
| `lead_events` | `assistant_conversation` (Meera) and `brochure_downloaded`. |
| `brochures` table and private `brochures` bucket | The current brochure per programme is downloaded through a 5-minute signed URL. |
| `public_upcoming_batches` view (kind = course) | Shows the "Next batch" date on programme pages. |
| `verify_certificate(p_public_id)` RPC | Certificate verification pages. |
| Private `transcripts` bucket | Meera conversation transcripts, uploaded by the agent. |

To load the website's programmes into a fresh database after running TACRM's migrations:

```bash
npm run seed:sql                        # regenerates supabase/seed.sql from lib/content.ts
psql "$DATABASE_URL" -f supabase/seed.sql
```

Then create a staff user in Supabase Auth and set their `profiles.role` to `admin`, so they can sign in at `/admin`. Published edits show on the site within 5 minutes, because pages revalidate every 300 seconds.

## Meera AI assistant

Meera is a clone of TechArima's ArimaAI. One LiveKit agent answers both the chat panel and voice calls.

- **Website:** `components/meera/*` holds the launcher, chat panel, voice panel and language picker. `app/api/livekit/token` creates one private room per visitor and dispatches the agent named `MEERA_AGENT_NAME`. If the agent doesn't join, chat falls back to `/api/chat`, which uses Claude through `ANTHROPIC_API_KEY`.
- **Agent:** `agent/` is a Python LiveKit Agents 1.9 worker. Like ArimaAI, speech and the LLM all run through LiveKit Inference, so only the LiveKit credentials are needed: Deepgram Nova-3 for speech-to-text, Cartesia Sonic-3 for text-to-speech (the ArimaAI voice) and GPT-4.1 mini. Both speech models support English, Tamil and Hindi, and they follow the language the visitor picks in the panel. The agent fetches its knowledge from `/api/meera/knowledge`, so it always matches the published content. It posts callbacks to `/api/meera/lead` only after the visitor explicitly agrees to be contacted.

```bash
cd agent
cp .env.example .env    # LiveKit credentials, WEBSITE_URL, MEERA_AGENT_SECRET
pip install -r requirements.txt
python agent.py download-files
python agent.py dev     # local test
lk agent create         # deploy to LiveKit Cloud (or build the Dockerfile and run anywhere)
```

## Deploy

The website is a standard Next.js app, so it runs on Render (Node web service), Vercel or Netlify.

**Render:**
- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Node 20 or later

**All hosts:**
1. Set the environment variables listed in `.env.example`.
2. Point `www.talentegra.com` at the service, and set `NEXT_PUBLIC_SITE_URL` to match.
3. Submit `https://www.talentegra.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URLs, sitemap, structured data |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes, for CMS | Content reads and admin sign-in |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes, for leads | Server-only: `capture_lead`, brochures, Meera leads |
| `RESEND_API_KEY`, `ADMISSIONS_ALERT_EMAIL`, `EMAIL_FROM` | Recommended | Email alert to admissions for every lead |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Recommended | Bot protection on forms |
| `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `MEERA_AGENT_NAME` | For Meera | Chat and voice sessions |
| `NEXT_PUBLIC_ASSISTANT_NAME` (+ `_TA`, `_HI`) | Optional | The assistant's name everywhere on the site; default Meera. Set `ASSISTANT_NAME` in the agent to match, then redeploy |
| `MEERA_AGENT_SECRET` | For Meera | Shared secret between the agent and `/api/meera/lead` |
| `ANTHROPIC_API_KEY`, `CHAT_MODEL` | Optional | Meera's text fallback |
| `NEXT_PUBLIC_GA_ID` | Optional | GA4, loaded only after cookie consent |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Search Console verification |

## Checks

```bash
npm run typecheck
npm run build && npm start &
BASE_URL=http://localhost:3000 npm run check:links   # crawls every page, sitemap URL and legacy redirect
```

## Security

- Forms are server actions with Zod validation, a honeypot field, per-IP rate limiting, optional Turnstile and an explicit consent checkbox.
- The service-role key is used only in server code.
- `/api/meera/lead` requires a bearer secret, compared in constant time.
- Security headers are set: HSTS, nosniff, frame options, referrer policy and permissions policy.
- `/admin` is noindex, rate-limited at login and role-checked, and RLS enforces access again in the database.

## Before going live: needs Talentegra's approval

- Curricula for all 8 programmes are proposed. A trainer approves each one in the CMS.
- Per-programme fee (within ₹75,000 to ₹1,50,000), duration, delivery formats and batch dates.
- Privacy, Terms and Refund pages need legal review. The data retention periods (24 months for enquiries, 12 months for Meera recordings) and the refund commitments for cancelled batches are proposals.
- Insights articles are short editorial pieces written for launch. They should be reviewed.
- Meera hosting (LiveKit Cloud project) and a listen-through of the Tamil and Hindi voice (`MEERA_VOICE` can be changed).
- Open curriculum questions: whether to keep AIX as an overview topic, whether to add a PHP/Laravel elective, and the GPU lab set-up.
