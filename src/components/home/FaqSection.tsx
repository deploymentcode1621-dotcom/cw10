"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";

export function FaqSection() {
  const { t } = useLang();
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t("Questions", "प्रश्न")} title={t("Frequently asked questions", "नेहमी विचारले जाणारे प्रश्न")} />
        <div className="mt-12"><FaqList /></div>
      </div>
    </section>
  );
}
