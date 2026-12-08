"use client";

import Link from "@/components/ui/LocalLink";
import { ShieldCheck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { getReview } from "@/data/review";
import { doctorPath, doctors } from "@/data/doctors";

/**
 * "Medically reviewed by Dr. …, on …". Renders only when src/data/review.ts has a real review for this page.
 */
export function MedicalReview({ reviewKey, className = "" }: { reviewKey: string; className?: string }) {
  const { t, b, lang } = useLang();
  const r = getReview(reviewKey);
  const d = r && doctors.find((x) => x.id === r.doctorId);
  if (!r || !d) return null;
  const date = new Date(`${r.date}T00:00:00`).toLocaleDateString(lang === "mr" ? "mr-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <p className={`flex items-start gap-2 rounded-2xl border border-sage-200 bg-sage-50 px-4 py-3 text-sm text-ink-800 ${className}`}>
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
      <span>
        {t("Medically reviewed by", "वैद्यकीय पुनरावलोकन:")}{" "}
        <Link href={doctorPath(d)} className="font-semibold text-sage-800 underline-offset-2 hover:underline">{b(d.name)}</Link>
        , {d.degrees}, {t("on", "दिनांक")} <time dateTime={r.date}>{date}</time>
      </span>
    </p>
  );
}
