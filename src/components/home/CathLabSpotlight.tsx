"use client";

import Image from "next/image";
import Link from "@/components/ui/LocalLink";
import { motion } from "framer-motion";
import { ArrowRight, Brain, HeartPulse, Microscope, Phone, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { site } from "@/data/site";

/**
 * Home-page spotlight on the centre's most advanced machine:
 * Philips Azurion 5M20 Cath Lab & DSA. Details are from the hospital brochure.
 */
export function CathLabSpotlight() {
  const { t } = useLang();

  const finds = [
    { icon: Brain, label: t("Brain vessel blockages", "मेंदूच्या रक्तवाहिन्यांतील ब्लॉकेज") },
    { icon: Zap, label: t("Aneurysm & AV malformation", "ॲन्युरिझम व एव्ही मालफॉर्मेशन") },
    { icon: HeartPulse, label: t("Cardiac angiography", "कार्डियाक अँजिओग्राफी") },
    { icon: Microscope, label: t("Carotid & renal artery stenosis", "कॅरोटिड व रीनल आर्टरी स्टेनोसिस") },
    { icon: ShieldCheck, label: t("Pulmonary embolism, limb ischaemia", "पल्मोनरी एम्बोलिझम, लिंब इस्केमिया") },
  ];

  const stats = [
    { k: t("Diagnosis + treatment", "निदान + उपचार"), v: t("in one sitting", "एकाच वेळी") },
    { k: t("No open surgery", "ओपन सर्जरी नाही"), v: t("through a tiny puncture", "लहान छिद्रातून") },
    { k: t("Same building", "एकाच इमारतीत"), v: t("as MRI, CT & ICU", "एमआरआय, सीटी व आयसीयूसोबत") },
  ];

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-24 lg:py-28">
      {/* ambient glows */}
      <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-sage-500/20 blur-3xl" aria-hidden />
      <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blush-500/15 blur-3xl" aria-hidden />
      <div className="grid-dots absolute inset-0 opacity-[0.06]" aria-hidden />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}
          className="relative lg:col-span-7"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_100px_-30px_rgba(85,179,165,0.55)]">
            <Image src="/images/gallery/cath-lab.jpg" alt="Philips Azurion 5M20 Cath Lab and DSA at Ashwini Neuro Care, Latur" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/70 via-transparent to-transparent" />
            {/* scanning sweep */}
            <motion.div
              aria-hidden
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sage-200/25 to-transparent"
              animate={{ left: ["-35%", "105%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-sage-300" /><span className="relative h-2.5 w-2.5 rounded-full bg-sage-300" /></span>
              {t("Live at our centre · Latur", "आमच्या केंद्रात कार्यरत · लातूर")}
            </div>
          </div>

          {/* floating spec card */}
          <motion.div
            animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity }}
            className="absolute -bottom-8 right-4 hidden rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:block lg:-right-6"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage-200">Philips</p>
            <p className="font-display text-3xl font-bold leading-none">Azurion</p>
            <p className="mt-1 text-sm font-semibold text-blush-300">5 M20 · Cath Lab &amp; DSA</p>
          </motion.div>
        </motion.div>

        {/* copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blush-300/30 bg-blush-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blush-200">
            <Sparkles className="h-3.5 w-3.5" /> {t("Our most advanced technology", "आमचे सर्वात प्रगत तंत्रज्ञान")}
          </span>
          <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl">
            {t("See inside every blood vessel.", "प्रत्येक रक्तवाहिनीच्या आत पाहा.")}{" "}
            <span className="bg-gradient-to-r from-sage-200 to-blush-300 bg-clip-text text-transparent">{t("Treat it on the same table.", "त्याच टेबलवर उपचार करा.")}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-sage-100/80">
            {t(
              "The Philips Azurion 5M20 Cath Lab with DSA (Digital Subtraction Angiography) maps the blood vessels of the brain, heart and body in real time. Blockages, aneurysms and AV malformations can be found precisely and, in many cases, treated right away — without opening the skull.",
              "फिलिप्स अझुरियन ५एम२० कॅथ लॅब व डीएसए (डिजिटल सबट्रॅक्शन अँजिओग्राफी) मेंदू, हृदय व शरीरातील रक्तवाहिन्यांचे थेट चित्र दाखवते. ब्लॉकेज, ॲन्युरिझम (नसांचा फुगवटा) व एव्ही मालफॉर्मेशन (नसांची गुंतागुंत) अचूक शोधून अनेकदा लगेच उपचार करता येतात — कवटी न उघडता."
            )}
          </p>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {finds.map((f, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07 }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage-400/20 text-sage-200"><f.icon className="h-4 w-4" /></span>
                {f.label}
              </motion.li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
            {stats.map((s, i) => (
              <div key={i} className="px-3 py-4 text-center sm:px-4">
                <p className="text-sm font-bold text-white">{s.k}</p>
                <p className="mt-0.5 text-[11px] text-sage-200/70">{s.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${site.strokeHelpline.tel}`} className="btn-blush"><Phone className="h-4 w-4" /> {t("Stroke helpline", "स्ट्रोक हेल्पलाइन")} {site.strokeHelpline.display}</a>
            <Link href="/gallery" className="btn border border-white/25 text-white hover:bg-white/10">{t("See the Cath Lab", "कॅथ लॅब पाहा")} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
