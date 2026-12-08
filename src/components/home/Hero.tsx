"use client";

import Link from "@/components/ui/LocalLink";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Phone, ShieldCheck, Siren } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { confirmedAccreditations, site } from "@/data/site";

export function Hero() {
  const { t, b } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-ink-900">
      {/* background video (muted, looping, no controls) */}
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/videos/hero.mp4"
        poster="/videos/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* very light dark tint on the left only (no white haze) so white text stays readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/50 via-ink-950/15 to-transparent" aria-hidden />
      <div className="container-x relative flex min-h-[calc(100svh-2.25rem)] items-center pb-20 pt-28 lg:pt-24">
        <div className="max-w-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.45)]">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-2">
            {/* Accreditation badges appear only after the hospital confirms a valid certificate (src/data/site.ts) */}
            {confirmedAccreditations().map((a, i) => (
              <span key={a.name} className={`eyebrow !bg-white/90 ${i % 2 ? "!text-blush-600" : ""}`}><ShieldCheck className="h-3.5 w-3.5" /> {b(a.label)}</span>
            ))}
            <span className="eyebrow !bg-white/90 !text-alert-600"><Siren className="h-3.5 w-3.5" /> {t("24-hour emergency & ambulance", "२४ तास आपत्कालीन सेवा व रुग्णवाहिका")}</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display mt-6 text-4xl font-semibold leading-[1.12] text-white sm:text-5xl xl:text-6xl">
            {t("Brain, spine & accident care,", "मेंदू, मणका व अपघात उपचार,")}{" "}
            <span className="relative whitespace-nowrap bg-gradient-to-r from-sage-200 to-blush-300 bg-clip-text text-transparent [text-shadow:none] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              {t("under one roof", "एकाच छताखाली")}
            </span>{" "}
            {t("in Latur", "लातूरमध्ये")}
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/95">
            {t(
              "A specialised stroke care centre with endoscopic brain & spine surgery, Cath Lab, 1.5 T MRI, high-speed CT, an air-conditioned ICU and a 24-hour ambulance.",
              "विशेष स्ट्रोक केअर सेंटर, एन्डोस्कोपिक ब्रेन व स्पाईन सर्जरी, कॅथ लॅब, १.५ टी एमआरआय, हाय-स्पीड सीटी, वातानुकुलीत आयसीयू आणि २४ तास रुग्णवाहिका."
            )}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact#appointment" className="btn-primary"><CalendarCheck className="h-4 w-4" /> {t("Book Appointment", "अपॉइंटमेंट घ्या")}</Link>
            <a href={`tel:${site.strokeHelpline.tel}`} className="btn-alert"><Siren className="h-4 w-4" /> {t("Stroke helpline", "स्ट्रोक हेल्पलाइन")} {site.strokeHelpline.display}</a>
            <Link href="/health-guide/stroke" className="btn border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">{t("Know the stroke signs", "स्ट्रोकची लक्षणे जाणून घ्या")} <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white">
            <a href={`tel:${site.landline.tel}`} className="flex items-center gap-2 hover:text-sage-200"><Phone className="h-4 w-4 text-sage-200" /><span><span className="text-white/75">{b(site.landline.label)}:</span> <b>{site.landline.display}</b></span></a>
            <a href={`tel:${site.mobile1.tel}`} className="hover:text-sage-200"><span className="text-white/75">{b(site.mobile1.label)}:</span> {site.mobile1.display}</a>
          </motion.div>
        </div>

      </div>

      {/* scroll cue
      <a href="#stroke-or-next" onClick={(e) => { e.preventDefault(); window.scrollBy({ top: window.innerHeight - 80, behavior: "smooth" }); }}
        aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/80 sm:flex">
        <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/70 p-1.5">
          <motion.span className="h-2 w-1 rounded-full bg-white" animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </span>
      </a> */}
    </section>
  );
}