"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { faqs as defaultFaqs } from "@/data/faqs";
import type { Bi } from "@/data/bi";

/**
 * Accordion. Every answer is always in the HTML (collapsed with CSS, not removed),
 * so search engines and AI tools can read all answers and they match the FAQPage schema.
 */
export function FaqList({ items = defaultFaqs, firstOpen = true }: { items?: { q: Bi; a: Bi; tag?: string }[]; firstOpen?: boolean }) {
  const { b, t } = useLang();
  const [open, setOpen] = useState<number | null>(firstOpen ? 0 : null);
  return (
    <div className="mx-auto grid max-w-3xl gap-3">
      {items.map((f, i) => {
        const on = open === i;
        const id = `faq-${i}-${f.q.en.length}`;
        return (
          <div key={i} className={`overflow-hidden rounded-2xl border transition-colors ${on ? "border-sage-300 bg-white shadow-soft" : "border-sage-100 bg-white/70"}`}>
            <h3>
              <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} aria-controls={id} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                <span className="text-base font-semibold text-ink-900">
                  {f.tag === "stroke" && <span className="mr-2 inline-flex translate-y-[-1px] items-center rounded-full bg-alert-50 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wider text-alert-600">{t("Stroke", "स्ट्रोक")}</span>}
                  {b(f.q)}
                </span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700 transition-transform duration-300 ${on ? "rotate-45" : ""}`}><Plus className="h-4 w-4" /></span>
              </button>
            </h3>
            <div id={id} className={`grid transition-[grid-template-rows,opacity] duration-300 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-700/85">{b(f.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
