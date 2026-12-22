import type { Metadata, MetadataRoute } from "next";

// Every public page of the landing site. The sitemap lists exactly these.
const site = {
  "/": {
    title: "Gateleaf — Plan Japan. Get your visa papers right.",
    description:
      "Plan a Japan trip with AI, check your own flight and hotel dates, and draft your Japan visa itinerary (Schedule of Stay) and checklist for VFS New Delhi. Monthly plans from $99, in US dollars.",
  },
  "/guides/japan-visa-itinerary-example": {
    title: "Japan Visa Itinerary Example and Schedule of Stay | Gateleaf",
    description: "See a fictional three-day Japan Schedule of Stay with dates, activities, contacts and accommodation, and download the official itinerary form.",
  },
  "/privacy": {
    title: "Privacy policy — Gateleaf",
    description:
      "How Gateleaf handles your trip, documents and account: what goes to AI, what is saved, how long it is kept and how to delete it.",
  },
  "/terms": {
    title: "Terms of use — Gateleaf",
    description:
      "What Gateleaf does and doesn’t do. It drafts a Japan visa itinerary and checklist; you review them and submit your own visa application.",
  },
} as const;

export type PagePath = keyof typeof site;
export const pages = Object.keys(site) as PagePath[];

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

export function discovery(configured?: string, path: PagePath = "/") {
  const home = publicHomepage(configured);
  const url = home && new URL(path, home).href;
  const { title, description } = site[path];
  return {
    metadata: {
      title,
      description,
      robots: { index: true, follow: true },
      alternates: url ? { canonical: url } : undefined,
      openGraph: { title, description, type: "website", siteName: "Gateleaf", url },
    } satisfies Metadata,
    robots: {
      rules: { userAgent: "*", allow: "/" },
      sitemap: home && `${home}sitemap.xml`,
    } satisfies MetadataRoute.Robots,
    sitemap: home ? pages.map((page) => ({ url: new URL(page, home).href })) : undefined,
  };
}
