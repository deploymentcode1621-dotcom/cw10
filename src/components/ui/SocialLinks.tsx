"use client";

import { useLang } from "@/context/LanguageContext";
import { site } from "@/data/site";

/** Official social profiles. Each link appears only when its URL is filled in src/data/site.ts. */
export function SocialLinks({ className = "mt-5" }: { className?: string }) {
  const { t } = useLang();
  const links = [
    { k: "Facebook", url: site.social.facebook },
    { k: "Instagram", url: site.social.instagram },
    { k: "YouTube", url: site.social.youtube },
    { k: t("Google reviews", "गुगल रिव्ह्यू"), url: site.googleProfileUrl },
  ].filter((l) => l.url);
  if (!links.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 text-xs font-semibold ${className}`} aria-label={t("Follow us", "आम्हाला फॉलो करा")}>
      {links.map((l) => (
        <li key={l.k}>
          <a href={l.url} target="_blank" rel="noopener noreferrer me" className="inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sage-100 transition hover:bg-white/15 hover:text-white">
            {l.k}
          </a>
        </li>
      ))}
    </ul>
  );
}
