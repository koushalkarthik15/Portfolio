import type { MetadataRoute } from "next";
import { PROFILE, PROJECTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/skills", ...PROJECTS.map(p => p.detailUrl)]
    .map(path => ({ url: new URL(path, PROFILE.portfolioUrl).href }));
}
