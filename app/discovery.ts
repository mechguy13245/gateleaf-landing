import type { Metadata, MetadataRoute } from "next";

const title = "Gateleaf — Travel paperwork, in sync";
const description =
  "See how Gateleaf checks travel plans against visa paperwork and spots date changes that affect your group. Try a sample trip to Japan.";

// Only publish a configured HTTPS origin with a DNS name. Request headers
// and the separately hosted workspace never determine the canonical URL.
function publicHomepage(configured?: string) {
  const value = configured?.trim();
  if (!value || !/^https:\/\/[^\s/@?#\\]+\/?$/i.test(value)) return;

  const url = URL.parse(value);
  if (!url || url.hostname.length > 253) return;

  const labels = url.hostname.split(".");
  const suffix = labels.at(-1);
  if (!suffix || labels.length < 2 || /^(localhost|local|\d+)$/.test(suffix)) return;
  if (labels.some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return;
  return url.href;
}

export function discovery(configured?: string) {
  const home = publicHomepage(configured);
  return {
    metadata: {
      title,
      description,
      robots: { index: true, follow: true },
      alternates: home ? { canonical: home } : undefined,
      openGraph: { title, description, type: "website", siteName: "Gateleaf", url: home },
    } satisfies Metadata,
    robots: {
      rules: { userAgent: "*", allow: "/" },
      sitemap: home && `${home}sitemap.xml`,
    } satisfies MetadataRoute.Robots,
    sitemap: home ? [{ url: home }] : undefined,
  };
}
