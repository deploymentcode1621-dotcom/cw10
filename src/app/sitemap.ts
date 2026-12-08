import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { guides } from "@/data/guides";
import { doctors, doctorPath } from "@/data/doctors";
import { languageUrls } from "@/lib/seo";

/** Date the content last changed. Update it when you publish changes (Google ignores a date that changes on every build). */
const CONTENT_UPDATED = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    { path: "/health-guide", priority: 0.7 },
    ...guides.map((g) => ({ path: `/health-guide/${g.slug}`, priority: g.slug === "stroke" ? 0.8 : 0.7 })),
    { path: "/doctors", priority: 0.8 },
    ...doctors.map((d) => ({ path: doctorPath(d), priority: 0.8 })),
    { path: "/about", priority: 0.6 },
    { path: "/facilities", priority: 0.6 },
    { path: "/gallery", priority: 0.5 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  const out: MetadataRoute.Sitemap = [];
  for (const { path, priority } of paths) {
    const urls = languageUrls(path);
    const alternates = { languages: urls.languages };
    out.push({ url: urls.en, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority, alternates });
    if ("mr" in urls && urls.mr) out.push({ url: urls.mr, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: Math.max(0.1, priority - 0.1), alternates });
  }
  return out;
}
