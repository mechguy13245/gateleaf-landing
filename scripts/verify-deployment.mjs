import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "https://gateleaf-landing.vercel.app").origin;
const app = new URL(process.argv[3] || "https://gateleaf-app.vercel.app").origin;
const canonical = new URL(process.env.GATELEAF_LANDING_ORIGIN || base).origin;
const headers = { "User-Agent": "Googlebot" };

async function get(path) {
  const response = await fetch(base + path, {
    headers,
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, `${path} must be available publicly`);
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i);
  return response.text();
}

const html = await get("/");
assert.match(html, /Your trip, minus/);
assert.doesNotMatch(html, /<meta\b[^>]*name="robots"[^>]*noindex/i);
assert.ok(html.includes(`rel="canonical" href="${canonical}/"`), "canonical must match the landing origin");
for (const section of ["start", "signin", "pricing"]) {
  assert.ok(html.includes(`href="${app}/#${section}"`), `${section} link must open the public workspace`);
}
assert.doesNotMatch(html, /href="https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:[\/#"])/i);

const robots = await get("/robots.txt");
assert.match(robots, /^User-Agent: \*$/im);
assert.match(robots, /^Allow: \/$/m);
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
const sitemap = await get("/sitemap.xml");
assert.deepEqual(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
  [canonical + "/"],
  "sitemap must contain only the public landing page",
);

console.log("PASS public home, Googlebot directives, canonical, sitemap and workspace links");
