"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Clock3, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLang } from "@/context/LanguageContext";
import { DoctorsPreview } from "@/components/home/DoctorsPreview";
import { CtaSection } from "@/components/home/CtaSection";
import { confirmedAccreditations, site } from "@/data/site";

export function AboutView() {
  const { t, b } = useLang();
  const accr = confirmedAccreditations();
  const pillars = [
    { icon: Clock3, title: t("Fast response", "जलद प्रतिसाद"), text: t("Immediate accident treatment, a stroke helpline and a 24-hour ambulance.", "ॲक्सिडेंटवर तात्काळ उपचार, स्ट्रोक हेल्पलाइन आणि २४ तास रुग्णवाहिका.") },
    { icon: ShieldCheck, title: t("Clear diagnosis", "स्पष्ट निदान"), text: t("1.5 T MRI, multislice CT, DSA, EEG and EMG help find the cause.", "१.५ टी एमआरआय, मल्टीस्लाईस सीटी, डीएसए, ईईजी व ईएमजी कारण शोधण्यास मदत करतात.") },
    { icon: HeartHandshake, title: t("Whole-patient care", "संपूर्ण रुग्णसेवा"), text: t("ICU, rooms, physiotherapy and counselling for the patient and the family.", "रुग्ण व कुटुंबासाठी आयसीयू, रूम्स, फिजीओथेरपी व समुपदेशन.") },
  ];
  return (
    <>
      <PageHero eyebrow={t("About us", "आमच्याबद्दल")} title={t("A neuro and trauma centre built for the first hour and the long recovery", "पहिल्या तासासाठी आणि दीर्घ पुनर्वसनासाठी उभारलेले न्यूरो व ट्रॉमा सेंटर")} crumbs={[{ label: t("About", "आमच्याबद्दल") }]} />

      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            {/* Whole building, never cropped (object-contain). To change the photo, replace /public/images/hospital-building.jpg */}
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#5b7fae] via-[#9fb6d3] to-cream shadow-lift ring-1 ring-sage-100">
              <Image src="/images/hospital-building.jpg" alt={`Full view of the Ashwini Accident & Neuro Care Center building, ${site.addressParts.street}, Latur`} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-contain" priority />
              <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-sage-800 backdrop-blur">{t("Our building · Ausa Road, Latur", "आमची इमारत · औसा रोड, लातूर")}</span>
            </div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity }} className="card absolute -bottom-6 -right-2 flex items-center gap-3 px-5 py-4 sm:-right-6">
              <Award className="h-8 w-8 text-blush-500" />
              {accr.length > 0 ? (
                <span className="text-sm leading-tight"><b className="block text-ink-900">{b(accr[0].label)}</b>{accr.slice(1).map((a) => b(a.label)).join(" · ")}</span>
              ) : (
                <span className="text-sm leading-tight"><b className="block text-ink-900">{t("24-hour emergency", "२४ तास आपत्कालीन सेवा")}</b>{t("Stroke & accident care", "स्ट्रोक व अपघात उपचार")}</span>
              )}
            </motion.div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">{t("Who we are", "आम्ही कोण")}</span>
            <h2 className="font-display mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">{t("Ashwini Accident & Neuro Care Center, Latur", "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर")}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700">
              <p>{t(`Ashwini Accident & Neuro Care Center is a specialised hospital at ${site.addressParts.street}, Latur, caring for conditions of the brain, spine and nerves and for accident and head injury patients.`, `अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर हे ${site.addressParts.streetMr}, लातूर येथील विशेष रुग्णालय असून मेंदू, मणका व नसांचे आजार तसेच अपघात व हेड इंजुरीच्या रुग्णांवर उपचार करते.`)}</p>
              <p>{t("Under the guidance of Dr. Sudhir Fattepurkar, neurosurgeon, and Dr. (Mrs.) Geeta Fattepurkar, radiologist, the centre brings treatment, imaging and intensive care together so that patients do not lose time moving between places.", "न्यूरोसर्जन डॉ. सुधीर फत्तेपूरकर आणि रेडिओलॉजिस्ट डॉ. सौ. गीता फत्तेपूरकर यांच्या मार्गदर्शनाखाली उपचार, इमेजिंग व अतिदक्षता एकत्र उपलब्ध आहेत, त्यामुळे रुग्णांचा वेळ एका ठिकाणाहून दुसरीकडे जाण्यात वाया जात नाही.")}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {accr.map((a, i) => (
                <span key={a.name} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${i % 2 ? "bg-blush-100 text-blush-600" : "bg-sage-100 text-sage-800"}`}><BadgeCheck className="h-4 w-4" /> {b(a.label)}</span>
              ))}
              <span className="flex items-center gap-2 rounded-full bg-sage-100 px-4 py-2 text-sm font-semibold text-sage-800"><Truck className="h-4 w-4" /> {t("24-hour ambulance", "२४ तास रुग्णवाहिका")}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow={t("How we work", "आमची कार्यपद्धती")} title={t("Three ideas behind our care", "आमच्या सेवेमागील तीन कल्पना")} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} whileHover={{ y: -8 }} className="card p-8 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-sage-100 to-blush-100 text-sage-700"><p.icon className="h-8 w-8" /></span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-3 text-ink-700/80">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <DoctorsPreview />
      <CtaSection />
    </>
  );
}
