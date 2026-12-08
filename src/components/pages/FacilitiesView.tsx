"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/context/LanguageContext";
import { facilities } from "@/data/facilities";
import { CtaSection } from "@/components/home/CtaSection";
import { TechTabs } from "@/components/home/TechTabs";

export function FacilitiesView() {
  const { t, b } = useLang();
  return (
    <>
      <PageHero eyebrow={t("Facilities", "सुविधा")} title={t("Available facilities", "उपलब्ध सुविधा")} subtitle={t("All the facilities offered at Ashwini Accident & Neuro Care Center, Latur.", "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर येथे उपलब्ध सर्व सुविधा.")} crumbs={[{ label: t("Facilities", "सुविधा") }]} />
      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}
                className="card group flex items-center gap-4 p-5">
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-700 transition group-hover:bg-sage-600 group-hover:text-white">
                  <Icon name={f.icon} className="h-6 w-6" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blush-500 text-[10px] font-bold text-white">{i + 1}</span>
                </span>
                <span className="font-semibold text-ink-900">{b(f.title)}</span>
              </motion.div>
            ))}
          </div>
          <Reveal className="relative mt-14 overflow-hidden rounded-[2.5rem] shadow-lift">
            <div className="relative aspect-[16/8]">
              <Image src="/images/cathlab-team.jpg" alt="Cath Lab team with the Philips Azurion DSA machine at Ashwini Neuro Care, Latur" fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 to-transparent" />
              <p className="font-display absolute bottom-6 left-6 right-6 text-2xl font-semibold text-white sm:text-3xl">{t("Cath Lab & DSA – Philips Azurion 5M20", "कॅथ लॅब व डीएसए – फिलिप्स अझुरियन ५एम२०")}</p>
            </div>
          </Reveal>
        </div>
      </section>
      <TechTabs />
      <CtaSection />
    </>
  );
}
