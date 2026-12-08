"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { hasMarathi, langFromPath, localizePath, stripLang, type Lang } from "@/lib/i18n";

export type { Lang };

/**
 * Bilingual helper.
 *  - In components:   const { t, b, href } = useLang();
 *                     t("English text", "मराठी मजकूर")     // inline pair
 *                     b(item.title)                        // data objects shaped { en, mr }
 *                     href("/contact")                     // "/contact" or "/mr/contact"
 *  The language comes from the URL: pages under /mr are Marathi, everything else is English.
 */
interface Ctx {
  lang: Lang;
  t: (en: string, mr: string) => string;
  b: (v: { en: string; mr: string }) => string;
  /** localise an internal path for the current language */
  href: (path: string) => string;
  /** the same page in the other language (falls back to that language's home page) */
  switchHref: string;
}

const LanguageContext = createContext<Ctx>({
  lang: "en",
  t: (en) => en,
  b: (v) => v.en,
  href: (p) => p,
  switchHref: "/mr",
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const base = stripLang(pathname);
  const other: Lang = lang === "en" ? "mr" : "en";
  const switchHref = other === "en" ? base : hasMarathi(base) ? localizePath(base, "mr") : "/mr";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value: Ctx = {
    lang,
    t: (en, mr) => (lang === "mr" ? mr : en),
    b: (v) => (lang === "mr" ? v.mr : v.en),
    href: (p) => localizePath(p, lang),
    switchHref,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
