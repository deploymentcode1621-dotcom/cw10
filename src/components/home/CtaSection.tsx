"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Check, FileText, CreditCard, MapPin, Navigation, Phone, Pill, Siren, UserRound } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { directionsUrl, site, waLink } from "@/data/site";

export function CtaSection() {
  const { t, b } = useLang();

  const actions = [
    { href: `tel:${site.strokeHelpline.tel}`, icon: Siren, label: t("Stroke helpline", "स्ट्रोक हेल्पलाइन"), value: site.strokeHelpline.display, note: t("For sudden stroke signs", "स्ट्रोकच्या अचानक लक्षणांसाठी"), cls: "from-alert-600 to-alert-700 text-white", pulse: true },
    { href: `tel:${site.landline.tel}`, icon: Phone, label: t("Emergency & ambulance", "आपत्कालीन व रुग्णवाहिका"), value: site.landline.display, note: t("24-hour ambulance service", "२४ तास रुग्णवाहिका"), cls: "from-sage-600 to-sage-700 text-white" },
    { href: waLink(t("Hello, I would like to book an appointment.", "नमस्कार, मला अपॉइंटमेंट घ्यायची आहे.")), icon: WhatsAppIcon, label: t("WhatsApp us", "व्हॉट्सॲप करा"), value: site.mobile1.display, note: t("Questions & appointments", "प्रश्न व अपॉइंटमेंट"), cls: "from-[#25D366] to-[#1da851] text-white", ext: true },
    { href: directionsUrl(), icon: Navigation, label: t("Get directions", "मार्ग पाहा"), value: t("Ausa Road, Latur", "औसा रोड, लातूर"), note: t("Open in Google Maps", "गुगल मॅपमध्ये उघडा"), cls: "from-blush-500 to-blush-600 text-white", ext: true },
  ];

  const bring = [
    { icon: FileText, text: t("Previous reports, X-ray, CT & MRI films", "जुने रिपोर्ट, एक्स-रे, सीटी व एमआरआय फिल्म्स") },
    { icon: Pill, text: t("List of current medicines", "सध्याच्या औषधांची यादी") },
    { icon: CreditCard, text: t("ID proof and insurance card (for cashless)", "ओळखपत्र व इन्शूरन्स कार्ड (कॅशलेससाठी)") },
    { icon: UserRound, text: t("A family member who knows the history", "रुग्णाची माहिती असलेला कुटुंबातील सदस्य") },
  ];

  return (
    <section className="section-y">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sage-800 via-ink-800 to-ink-900 p-6 text-white shadow-lift sm:p-10 lg:p-14">
          <div className="grid-dots absolute inset-0 opacity-10" aria-hidden />
          <motion.div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blush-500/30 blur-3xl" animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 9, repeat: Infinity }} />
          {[0, 1, 2].map((i) => (
            <span key={i} aria-hidden className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full border border-sage-300/30 animate-ripple" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Reveal>
                <span className="eyebrow !bg-white/10 !text-sage-200"><CalendarCheck className="h-3.5 w-3.5" /> {t("We are one call away", "आम्ही एका फोनच्या अंतरावर")}</span>
                <h2 className="font-display mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{t("Need care for a loved one? Reach us now.", "आपल्या प्रियजनांसाठी उपचार हवेत? आत्ताच संपर्क करा.")}</h2>
                <p className="mt-4 max-w-xl text-sage-100/85">{t("Choose the quickest way to reach the team. In an emergency, call — do not wait for a reply to a message.", "संपर्काचा सर्वात जलद मार्ग निवडा. आपत्कालीन स्थितीत फोन करा — संदेशाच्या उत्तराची वाट पाहू नका.")}</p>
              </Reveal>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {actions.map((a, i) => (
                  <motion.a key={i} href={a.href} {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-5 shadow-lift ${a.cls}`}>
                    {a.pulse && <span className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/25 animate-ripple" aria-hidden />}
                    <a.icon className="h-7 w-7" />
                    <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-white/80">{a.label}</p>
                    <p className="font-display mt-1 text-2xl font-bold">{a.value}</p>
                    <p className="mt-1 text-xs text-white/80">{a.note}</p>
                  </motion.a>
                ))}
              </div>
            </div>

            <Reveal delay={0.15} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <h3 className="font-display text-2xl font-semibold">{t("What to bring", "सोबत काय आणावे")}</h3>
              <ul className="mt-5 space-y-4">
                {bring.map((x, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 * i }} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-400/20 text-sage-200">
                      <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + 0.15 * i, type: "spring" }}><Check className="h-4 w-4" /></motion.span>
                    </span>
                    <span className="flex items-start gap-2 text-[15px] text-sage-50"><x.icon className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" /> {x.text}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-7 flex gap-3 rounded-2xl bg-white/10 p-4 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blush-300" />
                <p>{b(site.address)}<br /><span className="text-sage-200/80">{b(site.landmark)}</span></p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
