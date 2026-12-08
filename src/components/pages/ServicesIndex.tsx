"use client";

import Link from "@/components/ui/LocalLink";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { CtaSection } from "@/components/home/CtaSection";

export function ServicesIndex() {
  const { t, b } = useLang();
  return (
    <>
      <PageHero
        eyebrow={t("Our services", "आमच्या सेवा")}
        title={t("Care for the brain, spine and accident victims", "मेंदू, मणका व अपघातग्रस्तांसाठी उपचार")}
        subtitle={t(`Stroke care, trauma, endoscopic surgery, imaging, ICU, physiotherapy and counselling — all at ${site.addressParts.street}, Latur.`, `स्ट्रोक उपचार, ट्रॉमा, एन्डोस्कोपिक शस्त्रक्रिया, इमेजिंग, आयसीयू, फिजीओथेरपी व समुपदेशन — सर्व काही ${site.addressParts.streetMr}, लातूर येथे.`)}
        crumbs={[{ label: t("Services", "सेवा") }]}
      />
      <section className="section-y">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }} whileHover={{ y: -8 }}>
              <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sage-100 text-sage-700 transition group-hover:rotate-3 group-hover:scale-110 group-hover:bg-sage-600 group-hover:text-white"><Icon name={s.icon} className="h-7 w-7" /></span>
                <h2 className="font-display mt-5 text-2xl font-semibold text-ink-900">{b(s.title)}</h2>
                <p className="mt-3 flex-1 text-[15px] text-ink-700/80">{b(s.short)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-700 transition-all group-hover:gap-3">{t("Learn more", "अधिक माहिती")} <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
