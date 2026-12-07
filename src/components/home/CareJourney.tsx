"use client";

import { motion } from "framer-motion";
import { Ambulance, BedDouble, HeartHandshake, ScanLine, Stethoscope } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CareJourney() {
  const { t } = useLang();
  const steps = [
    { icon: Ambulance, title: t("Call or arrive", "फोन करा किंवा या"), text: t("Ambulance support and immediate accident treatment.", "रुग्णवाहिका सेवा आणि अपघातावर तात्काळ उपचार."), tone: "bg-alert-50 text-alert-600" },
    { icon: Stethoscope, title: t("Assessment", "तपासणी"), text: t("The medical team examines the patient and decides what is needed.", "वैद्यकीय टीम रुग्णाची तपासणी करून पुढील गरज ठरवते."), tone: "bg-sage-100 text-sage-700" },
    { icon: ScanLine, title: t("Scan & tests", "स्कॅन व चाचण्या"), text: t("CT, MRI, sonography, 2D Echo, EEG, EMG or DSA as required.", "आवश्यकतेनुसार सीटी, एमआरआय, सोनोग्राफी, 2D Echo, ईईजी, ईएमजी किंवा डीएसए."), tone: "bg-blush-100 text-blush-600" },
    { icon: BedDouble, title: t("Treatment & ICU", "उपचार व आयसीयू"), text: t("Medical or endoscopic surgical treatment with ICU monitoring.", "औषधोपचार किंवा एन्डोस्कोपिक शस्त्रक्रिया आणि आयसीयू देखरेख."), tone: "bg-sage-100 text-sage-700" },
    { icon: HeartHandshake, title: t("Recovery", "पुनर्वसन"), text: t("Physiotherapy and counselling for patient and family.", "रुग्ण व कुटुंबासाठी फिजीओथेरपी व समुपदेशन."), tone: "bg-blush-100 text-blush-600" },
  ];
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={t("Patient journey", "रुग्णाचा प्रवास")} title={t("From the first call to recovery", "पहिल्या फोनपासून बरे होईपर्यंत")} subtitle={t("A clear path so families always know what happens next.", "कुटुंबीयांना पुढे काय होणार हे नेहमी समजावे यासाठी स्पष्ट मार्ग.")} />
        <div className="relative mt-14">
          <motion.div aria-hidden className="absolute left-0 right-0 top-9 hidden h-0.5 origin-left bg-gradient-to-r from-alert-500 via-sage-400 to-blush-400 lg:block"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeOut" }} />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 0.12} className="relative text-center">
                <motion.div whileHover={{ scale: 1.1, rotate: 4 }} className={`relative mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-3xl shadow-soft ring-8 ring-cream ${s.tone}`}>
                  <s.icon className="h-8 w-8" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white">{i + 1}</span>
                </motion.div>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-700/80">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
