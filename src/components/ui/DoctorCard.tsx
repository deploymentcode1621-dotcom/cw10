"use client";

import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import type { Doctor } from "@/data/doctors";
import { DoctorPhoto } from "./DoctorPhoto";

export function DoctorCard({ d, index = 0 }: { d: Doctor; index?: number }) {
  const { b } = useLang();
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12, duration: 0.7 }}
      whileHover={{ y: -8 }}
      className="card group overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-sage-100 to-blush-100">
        <DoctorPhoto d={d} alt={`${b(d.name)} – ${b(d.role)}`} sizes="(min-width:1024px) 40vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/50 to-transparent" />
      </div>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blush-500">{b(d.role)}</p>
        <h3 className="font-display mt-2 text-2xl font-semibold text-ink-900">{b(d.name)}</h3>
        <p className="mt-1 text-sm font-medium text-sage-700">{d.degrees}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-700/85">{b(d.about)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {d.focus.map((f, i) => <span key={i} className="rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-800">{b(f)}</span>)}
        </div>
      </div>
    </motion.article>
  );
}
