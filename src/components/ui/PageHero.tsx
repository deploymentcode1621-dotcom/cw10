"use client";

import Link from "@/components/ui/LocalLink";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

export function PageHero({
  eyebrow, title, subtitle, crumbs = [], tone = "sage", titleAs = "h1",
}: {
  eyebrow?: string; title: string; subtitle?: string;
  crumbs?: { label: string; href?: string }[]; tone?: "sage" | "alert";
  /** use "p" when the page's <h1> is further down */
  titleAs?: "h1" | "p";
}) {
  const Title = titleAs;
  const { t } = useLang();
  return (
    <section className={`relative overflow-hidden ${tone === "alert" ? "bg-gradient-to-br from-alert-50 via-white to-blush-50" : "bg-gradient-to-br from-sage-100 via-cream to-blush-50"}`}>
      <div className="grid-dots absolute inset-0 opacity-60" aria-hidden />
      <motion.div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage-300/30 blur-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9, repeat: Infinity }} />
      <motion.div aria-hidden className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-blush-200/50 blur-3xl" animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 11, repeat: Infinity }} />
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm text-ink-700/70">
          <Link href="/" className="hover:text-sage-700">{t("Home", "मुख्यपृष्ठ")}</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-sage-700">{c.label}</Link> : <span className="font-medium text-ink-800">{c.label}</span>}
            </span>
          ))}
        </nav>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          {eyebrow && <span className={`eyebrow ${tone === "alert" ? "!bg-alert-50 !text-alert-600" : ""}`}>{eyebrow}</span>}
          <Title className="font-display mt-4 text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl">{title}</Title>
          {subtitle && <p className="mt-4 text-lg text-ink-700/80">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
