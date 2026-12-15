// Crawls a running site and fails if any internal link, sitemap URL or legacy redirect is broken.
// Usage: npm run build && npm start & BASE_URL=http://localhost:3000 npm run check:links
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const seen = new Map();
const queue = ["/"];
const broken = [];
const sources = new Map();

const hrefs = (html) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: "follow" });
  seen.set(path, res.status);
  if (res.status >= 400) { broken.push(`${res.status} ${path} (linked from ${sources.get(path) ?? "start"})`); continue; }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) continue;
  const html = await res.text();
  for (const h of hrefs(html)) {
    if (h.startsWith("#") || /^(mailto:|tel:|https?:)/.test(h)) {
      if (h === "#" || h === "") broken.push(`dummy link "${h}" on ${path}`);
      continue;
    }
    const clean = h.split("#")[0];
    if (!clean.startsWith("/")) continue;
    if (!seen.has(clean) && !queue.includes(clean)) { queue.push(clean); sources.set(clean, path); }
  }
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const sm = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of sm) {
  const s = seen.get(p) ?? (await fetch(BASE + p)).status;
  if (s >= 400) broken.push(`${s} ${p} (in sitemap.xml)`);
}
for (const p of ["/robots.txt", "/llms.txt", "/llms-full.txt", "/api/meera/knowledge"]) {
  const s = (await fetch(BASE + p)).status;
  if (s !== 200) broken.push(`${s} ${p}`);
}
for (const p of ["/devops-training.php", "/aws-certification-training.php", "/about-us.php", "/refund.php", "/blockchain-training.php"]) {
  const r = await fetch(BASE + p, { redirect: "manual" });
  if (r.status !== 308 && r.status !== 301) broken.push(`${r.status} ${p} (expected permanent redirect)`);
}

console.log(`Checked ${seen.size} pages and ${sm.length} sitemap URLs.`);
if (broken.length) { console.error("Broken:\n" + broken.join("\n")); process.exit(1); }
console.log("No broken or dummy links.");
