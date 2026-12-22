import { test } from "node:test";
import assert from "node:assert/strict";
import { discovery, pages } from "../app/discovery.ts";

test("Googlebot and all other crawlers can index the public landing page", () => {
  for (const origin of [undefined, "https://gateleaf.example"]) {
    const { robots, metadata } = discovery(origin);
    assert.deepEqual(robots.rules, { userAgent: "*", allow: "/" });
    assert.deepEqual(metadata.robots, { index: true, follow: true });
  }
});

test("canonical, Open Graph and sitemap URLs share the configured landing origin", () => {
  const home = "https://gateleaf.example/";
  for (const origin of [home, " https://GATELEAF.example:443 "]) {
    const { metadata, robots, sitemap } = discovery(origin);
    assert.equal(metadata.alternates.canonical, home);
    assert.equal(metadata.openGraph.url, home);
    assert.equal(robots.sitemap, home + "sitemap.xml");
    assert.deepEqual(sitemap, [{ url: home }, { url: home + "guides/japan-visa-itinerary-example" }, { url: home + "privacy" }, { url: home + "terms" }]);
  }
});

test("the guide and legal pages have their own canonical URLs and titles", () => {
  const home = "https://gateleaf.example/";
  for (const page of ["guides/japan-visa-itinerary-example", "privacy", "terms"]) {
    const { metadata } = discovery(home, "/" + page);
    assert.equal(metadata.alternates.canonical, home + page);
    assert.equal(metadata.openGraph.url, home + page);
    assert.deepEqual(metadata.robots, { index: true, follow: true });
    assert.notEqual(metadata.title, discovery(home).metadata.title);
  }
  assert.deepEqual(pages, ["/", "/guides/japan-visa-itinerary-example", "/privacy", "/terms"]);
});

test("the home page makes one promise: Japan planning and visa papers", () => {
  const { title, description } = discovery().metadata;
  assert.match(title, /Plan Japan\. Get your visa papers right\./);
  assert.match(description, /Japan visa itinerary \(Schedule of Stay\)/);
  assert.match(description, /VFS New Delhi/);
});

test("missing, invalid or local origins cannot be published to crawlers", () => {
  for (const origin of [
    undefined, "", "invalid", "http://gateleaf.example", "https://localhost:3003",
    "https://gateleaf.localhost", "https://gateleaf.local", "https://127.0.0.1",
    "https://127.1", "https://[::1]", "https://192.168.0.1", "https://internal",
    "https://gateleaf..example", "https://-gateleaf.example", "https://example.invalid:123456",
    "https://user:pass@gateleaf.example", "https://gateleaf.example/app",
    "https://gateleaf.example/?campaign=test", "https://gateleaf.example/#faq",
  ]) {
    const { metadata, robots, sitemap } = discovery(origin);
    assert.equal(discovery(origin, "/privacy").metadata.alternates, undefined, origin);
    assert.equal(metadata.alternates, undefined, origin);
    assert.equal(metadata.openGraph.url, undefined, origin);
    assert.equal(robots.sitemap, undefined, origin);
    assert.equal(sitemap, undefined, origin);
  }
});
