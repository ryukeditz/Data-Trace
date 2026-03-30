import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/utils/site";

const pages = ["/", "/scan", "/results", "/privacy", "/terms", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: absoluteUrl(page),
    lastModified: new Date(),
    changeFrequency: page === "/" ? "weekly" : "monthly",
    priority: page === "/" ? 1 : 0.7,
  }));
}
