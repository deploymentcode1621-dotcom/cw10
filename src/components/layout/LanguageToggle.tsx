"use client";

import NextLink from "next/link";
import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { stripLang, localizePath, hasMarathi } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * English ⇄ मराठी switch. Each option is a real link to the same page in the other language
 * (/about ⇄ /mr/about), so search engines can follow it too.
 *  - compact (default in the navbar): a small round icon link with a tiny badge of the current language.
 *  - full: the EN | मराठी segmented switch (used inside the mobile drawer).
 */
export function LanguageToggle({ className, glass = false, variant = "compact" }: { className?: string; glass?: boolean; variant?: "compact" | "full" }) {
  const { lang, switchHref } = useLang();
  const base = stripLang(usePathname() || "/");
  const enHref = base;
  const mrHref = hasMarathi(base) ? localizePath(base, "mr") : "/mr";

  if (variant === "compact") {
    const next = lang === "en" ? "मराठी" : "English";
    return (
      <NextLink
        href={switchHref}
        hrefLang={lang === "en" ? "mr-IN" : "en-IN"}
        title={`Language / भाषा: ${next}`}
        aria-label={`Switch language to ${next} / भाषा बदला`}
        className={cn(
          "group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105",
          glass ? "border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20" : "border-sage-200 bg-white text-sage-700 shadow-sm hover:border-sage-300 hover:bg-sage-50",
          className
        )}
      >
        <Languages className="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-12" aria-hidden />
        <span className="absolute -bottom-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blush-500 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white">
          {lang === "en" ? "EN" : "म"}
        </span>
      </NextLink>
    );
  }

  const opts = [
    { k: "en" as const, label: "EN", href: enHref, hl: "en-IN" },
    { k: "mr" as const, label: "मराठी", href: mrHref, hl: "mr-IN" },
  ];
  return (
    <div role="group" aria-label="Language / भाषा" className={cn("relative flex items-center rounded-full border p-1 transition-colors duration-300", glass ? "border-white/40 bg-white/10 backdrop-blur-md" : "border-sage-200 bg-white shadow-sm", className)}>
      <Languages className={cn("ml-2 mr-1 h-4 w-4", glass ? "text-white" : "text-sage-600")} aria-hidden />
      {opts.map((o) => (
        <NextLink
          key={o.k}
          href={o.href}
          hrefLang={o.hl}
          aria-current={lang === o.k ? "true" : undefined}
          className={cn("relative z-10 rounded-full px-3 py-1 text-xs font-bold transition-colors", lang === o.k ? "text-white" : glass ? "text-white/85 hover:text-white" : "text-sage-700 hover:text-sage-900")}
        >
          {lang === o.k && <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-sage-600" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          {o.label}
        </NextLink>
      ))}
    </div>
  );
}
