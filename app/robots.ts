import type { MetadataRoute } from "next";
import { discovery } from "./discovery";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  return discovery(process.env.GATELEAF_LANDING_ORIGIN).robots;
}
