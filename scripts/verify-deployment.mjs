import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "https://gateleaf-landing.vercel.app").origin;
const app = new URL(process.argv[3] || "https://gateleaf-app.vercel.app").origin;
const canonical = new URL(process.env.GATELEAF_LANDING_ORIGIN || base).origin;
const headers = { "User-Agent": "Googlebot" };

async function fetchPublic(path) {
  const response = await fetch(base + path, {
    headers,
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, `${path} must be available publicly`);
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i);
  return response;
}
const get = async (path) => (await fetchPublic(path)).text();

function crawlable(html, path) {
  assert.doesNotMatch(html, /<meta\b[^>]*name="robots"[^>]*noindex/i, `${path} must be indexable`);
  const url = canonical + path;
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `${path} canonical must match the landing origin`);
  assert.doesNotMatch(html, /href="https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:[\/#"])/i);
}

const html = await get("/");
crawlable(html, "/");
assert.match(html, /Plan Japan\./);
assert.match(html, /Get your visa papers right\./);
for (const section of ["start", "signin"]) {
  assert.ok(html.includes(`href="${app}/#${section}"`), `${section} link must open the public workspace`);
}
for (const legal of ['href="/privacy"', 'href="/terms"']) assert.ok(html.includes(legal), `home must link ${legal}`);

const privacy = await get("/privacy");
crawlable(privacy, "/privacy");
for (const statement of [
  "Amazon Bedrock",
  "Raw uploads aren’t stored",
  "Saved trips are kept until 30 days after your trip ends",
  "up to 24 hours",
  "team@helion.agency",
  "20 December 2026",
]) {
  assert.ok(privacy.includes(statement), `privacy policy must state: ${statement}`);
}
const terms = await get("/terms");
crawlable(terms, "/terms");
for (const statement of ["doesn’t submit visa applications", "VFS New Delhi applicants only", "20 December 2026"]) {
  assert.ok(terms.includes(statement), `terms must state: ${statement}`);
}

for (const [path, type] of [
  ["/itinerary-preview.webp", "image/webp"],
  ["/sample-japan-visa-itinerary.pdf", "application/pdf"],
]) {
  const response = await fetchPublic(path);
  assert.equal(response.headers.get("content-type"), type, `${path} must be served as ${type}`);
}

const robots = await get("/robots.txt");
assert.match(robots, /^User-Agent: \*$/im);
assert.match(robots, /^Allow: \/$/m);
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
const sitemap = await get("/sitemap.xml");
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
  [canonical + "/", canonical + "/privacy", canonical + "/terms"],
  "sitemap must list the home page, privacy policy and terms only",
);

console.log("PASS public home, privacy and terms, Googlebot directives, canonicals, sitemap, sample itinerary and workspace links");
