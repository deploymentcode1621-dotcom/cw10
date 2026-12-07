"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { faqs } from "@/data/faqs";

export function FaqList() {
  const { b, t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto grid max-w-3xl gap-3">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <div key={i} className={`overflow-hidden rounded-2xl border transition-colors ${on ? "border-sage-300 bg-white shadow-soft" : "border-sage-100 bg-white/70"}`}>
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 p-5 text-left">
              <span className="text-base font-semibold text-ink-900">{f.tag === "stroke" && <span className="mr-2 inline-flex translate-y-[-1px] items-center rounded-full bg-alert-50 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wider text-alert-600">{t("Stroke", "स्ट्रोक")}</span>}{b(f.q)}</span>
              <motion.span animate={{ rotate: on ? 45 : 0 }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700"><Plus className="h-4 w-4" /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-700/85">{b(f.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
