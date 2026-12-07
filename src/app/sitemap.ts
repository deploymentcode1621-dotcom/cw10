import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { services } from "@/data/services";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/about", "/services", "/health-guide", "/doctors", "/facilities", "/gallery", "/contact"];
  return [
    ...fixed.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...guides.map((g) => ({ url: `${SITE_URL}/health-guide/${g.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: g.slug === "stroke" ? 0.9 : 0.7 })),
  ];
}
