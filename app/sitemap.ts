import type { MetadataRoute } from "next";
import { notFound } from "next/navigation";
import { discovery } from "./discovery";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN).sitemap ?? notFound();
}
