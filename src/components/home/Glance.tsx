"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Truck } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { EcgLine } from "@/components/ui/EcgLine";
import { facilities } from "@/data/facilities";
import { site } from "@/data/site";

const tile = "relative overflow-hidden rounded-[1.75rem] p-5 sm:p-6 transition-transform duration-500 hover:-translate-y-1";

export function Glance() {
  const { t } = useLang();
  return (
    <section className="relative flex items-center py-14 lg:min-h-[calc(100svh-76px)] lg:py-6">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("At a glance", "एका नजरेत")}
          title={t("Everything a neuro emergency needs, in one building", "न्यूरो आपत्कालीन स्थितीसाठी आवश्यक सर्व काही, एकाच इमारतीत")}
          compact
          subtitle={t("From the first scan to ICU care and rehabilitation — a closer look at what the centre offers.", "पहिल्या स्कॅनपासून आयसीयू व पुनर्वसनापर्यंत — केंद्रातील सुविधांवर एक नजर.")}
        />

        <div className="mt-10 grid auto-rows-[minmax(170px,auto)] gap-4 sm:grid-cols-2 lg:mt-6 lg:h-[clamp(470px,calc(100svh-290px),680px)] lg:auto-rows-fr lg:grid-cols-4 lg:grid-rows-3">
          {/* MRI */}
          <Reveal className={`${tile} bg-gradient-to-br from-sage-700 to-ink-800 text-white sm:col-span-2 lg:row-span-2`}>
            <div className="relative z-10 max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-200">{t("Siemens MAGNETOM Sempra · Germany", "सिमेन्स मॅग्नेटोम सेम्प्रा · जर्मनी")}</p>
              <p className="font-display mt-2 text-7xl font-bold leading-none lg:text-6xl xl:text-7xl 2xl:text-8xl"><CountUp to={1.5} decimals={1} /><span className="text-4xl text-sage-300"> T</span></p>
              <p className="mt-2 text-xl font-semibold">{t("MRI Scan", "एमआरआय स्कॅन")}</p>
              <p className="mt-3 text-sm text-sage-100/80">{t("Early stroke detection, brain & spine, joints and tumours. Spectroscopy, CSF flow, BOLD fMRI and fibre tractography.", "स्ट्रोकचे लवकर निदान, मेंदू व मणका, सांधे आणि ट्यूमर. स्पेक्ट्रोस्कोपी, सीएसएफ फ्लो, बोल्ड एफएमआरआय व फायबर ट्रॅक्टोग्राफी.")}</p>
            </div>
            {/* scanner bore */}
            <div className="absolute -bottom-16 -right-16 h-72 w-72 sm:h-80 sm:w-80" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="absolute rounded-full border border-sage-300/30" style={{ inset: i * 28 }} />
              ))}
              <div className="absolute inset-[84px] overflow-hidden rounded-full bg-sage-300/10">
                <div className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-sage-200 to-transparent shadow-[0_0_20px_4px_rgba(133,205,193,0.8)] animate-scan" />
              </div>
              <motion.div className="absolute inset-[112px] rounded-full bg-blush-400/50 blur-xl" animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity }} />
            </div>
          </Reveal>

          {/* ambulance */}
          <Reveal delay={0.08} className={`${tile} bg-blush-100 pb-12`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">{t("Ambulance", "रुग्णवाहिका")}</p>
            <p className="font-display mt-1 text-5xl font-bold text-ink-900 xl:text-6xl"><CountUp to={24} /><span className="text-2xl"> {t("hrs", "तास")}</span></p>
            <p className="mt-2 text-sm text-ink-700">{t("Round-the-clock ambulance service", "२४ तास रुग्णवाहिकेची सोय")}</p>
            <motion.div className="absolute bottom-2.5 left-0 text-blush-600" animate={{ x: ["-10%", "420%"] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }}><Truck className="h-7 w-7" /></motion.div>
            <div className="absolute bottom-2 left-0 h-px w-full bg-blush-300" />
          </Reveal>

          {/* cathlab */}
          <Reveal delay={0.14} className={`${tile} bg-ink-900 text-white`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-300">Cath Lab &amp; DSA</p>
            <p className="font-display mt-1 text-xl font-semibold xl:text-2xl">Philips Azurion 5M20</p>
            <p className="mt-2 text-sm text-sage-100/75">{t("See and treat blood-vessel blockages.", "रक्तवाहिन्यांचे अडथळे पाहा व उपचार करा.")}</p>
            <svg viewBox="0 0 200 80" className="absolute bottom-0 right-0 h-14 w-full opacity-50" aria-hidden fill="none">
              {["M0 60 C40 60 50 20 90 20 S150 40 200 10", "M90 20 C110 20 120 55 160 60 S190 55 200 70", "M50 40 C60 70 90 75 120 70"].map((d, i) => (
                <motion.path key={i} d={d} stroke={i === 0 ? "#f57a9c" : "#55b3a5"} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8"
                  animate={{ strokeDashoffset: [0, -56] }} transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }} />
              ))}
            </svg>
          </Reveal>

          {/* CT */}
          <Reveal delay={0.1} className={`${tile} border border-sage-100 bg-white shadow-soft`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">CT Scan</p>
            <p className="font-display mt-1 text-xl font-semibold text-ink-900 xl:text-2xl">{t("High-speed multislice", "हाय-स्पीड मल्टीस्लाईस")}</p>
            <p className="mt-2 text-sm text-ink-700/80">Siemens SOMATOM · {t("Germany", "जर्मनी")}</p>
            <div className="absolute -bottom-16 -right-16 h-36 w-36 animate-spin-slow rounded-full border-[10px] border-dashed border-sage-200" aria-hidden />
            <div className="absolute -bottom-9 -right-9 h-24 w-24 rounded-full border-4 border-blush-200" aria-hidden />
          </Reveal>

          {/* ICU */}
          <Reveal delay={0.16} className={`${tile} bg-sage-100 pb-10`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-700">ICU</p>
            <p className="font-display mt-1 text-xl font-semibold text-ink-900 xl:text-2xl">{t("Air-conditioned ICU", "वातानुकुलीत आयसीयू")}</p>
            <p className="mt-2 text-sm text-ink-700">{t("Central monitors, ventilators, central O₂ & suction", "सेंट्रल मॉनिटर्स, व्हेंटीलेटर्स, सेंट्रल ऑक्सिजन व सक्शन")}</p>
            <EcgLine className="absolute -bottom-1 left-0 h-9 w-full text-sage-600 opacity-70" />
          </Reveal>

          {/* insurance */}
          <Reveal delay={0.12} className={`${tile} bg-gradient-to-br from-blush-500 to-blush-600 text-white sm:col-span-2`}>
            <div className="flex items-center gap-5">
              <motion.div initial={{ scale: 0.6, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12 }} className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/20 backdrop-blur">
                <BadgeCheck className="h-10 w-10" />
              </motion.div>
              <div>
                <p className="font-display text-2xl font-semibold sm:text-3xl">{t("Cashless insurance facility", "कॅशलेस इन्शूरन्स सुविधा")}</p>
                <p className="mt-1 text-sm text-white/85">{t("Available at the centre — call the front desk to confirm your policy.", "केंद्रात उपलब्ध — आपली पॉलिसी निश्चित करण्यासाठी रिसेप्शनला फोन करा.")}</p>
              </div>
            </div>
          </Reveal>

          {/* count */}
          <Reveal delay={0.18} className={`${tile} border border-sage-100 bg-white shadow-soft`}>
            <p className="font-display text-5xl font-bold text-sage-600 xl:text-6xl"><CountUp to={facilities.length} /></p>
            <p className="mt-1 text-lg font-semibold text-ink-900">{t("facilities under one roof", "सुविधा एकाच छताखाली")}</p>
            <p className="mt-2 text-sm text-ink-700/80">{t("Stroke care, trauma, surgery, imaging, ICU, physiotherapy & counselling.", "स्ट्रोक, ट्रॉमा, शस्त्रक्रिया, इमेजिंग, आयसीयू, फिजीओथेरपी व समुपदेशन.")}</p>
          </Reveal>

          {/* helpline */}
          <Reveal delay={0.2} className={`${tile} bg-alert-50 border border-alert-500/20`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-alert-600">{t("Stroke helpline", "स्ट्रोक हेल्पलाइन")}</p>
            <a href={`tel:${site.strokeHelpline.tel}`} className="font-display mt-2 block text-3xl font-bold text-alert-700 hover:underline">{site.strokeHelpline.display}</a>
            <p className="mt-2 text-sm text-ink-700">{t("Call at the first sign of a stroke.", "स्ट्रोकचे पहिले लक्षण दिसताच फोन करा.")}</p>
            <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-alert-500/20 animate-ripple" aria-hidden />
          </Reveal>
        </div>
      </div>
    </section>
  );
}