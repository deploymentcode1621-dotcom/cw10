"use client";

import Link from "@/components/ui/LocalLink";
import { motion } from "framer-motion";
import { ArrowRight, Siren } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { guides } from "@/data/guides";
import { CtaSection } from "@/components/home/CtaSection";

export function GuideIndex() {
  const { t, b } = useLang();
  return (
    <>
      <PageHero
        eyebrow={t("Health guide", "आरोग्य मार्गदर्शन")}
        title={t("Know the condition. Know what to do.", "आजार ओळखा. काय करावे ते जाणून घ्या.")}
        subtitle={t("Plain-language information on stroke, head injury & trauma, spine problems, epilepsy, brain tumour and nerve disorders — with first-aid steps.", "स्ट्रोक, डोक्याची दुखापत व ट्रॉमा, मणक्याचे आजार, एपिलेप्सी, ब्रेन ट्यूमर आणि नसांचे आजार यावर सोप्या भाषेत माहिती — प्राथमिक उपचारांसह.")}
        crumbs={[{ label: t("Health Guide", "आरोग्य मार्गदर्शन") }]}
      />
      <section className="section-y">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <motion.div key={g.slug} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }} whileHover={{ y: -8 }}>
              <Link href={`/health-guide/${g.slug}`} className={`card group relative flex h-full flex-col overflow-hidden p-7 ${g.emergency ? "ring-2 ring-alert-500/30" : ""}`}>
                {g.emergency && <span className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-alert-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-alert-600"><Siren className="h-3 w-3" /> {t("Emergency", "आपत्कालीन")}</span>}
                <span className={`flex h-14 w-14 items-center justify-center rounded-3xl transition group-hover:scale-110 group-hover:rotate-3 ${g.emergency ? "bg-alert-50 text-alert-600" : "bg-sage-100 text-sage-700"}`}><Icon name={g.icon} className="h-7 w-7" /></span>
                <h2 className="font-display mt-5 text-2xl font-semibold text-ink-900">{b(g.title)}</h2>
                <p className="mt-3 flex-1 text-[15px] text-ink-700/80">{b(g.tagline)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-700 transition-all group-hover:gap-3">{t("Read guide", "मार्गदर्शन वाचा")} <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
