"use client";

import Link from "@/components/ui/LocalLink";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Ban, Check, HeartPulse, Phone, Siren } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { guides, type Guide } from "@/data/guides";
import { site } from "@/data/site";
import { CtaSection } from "@/components/home/CtaSection";
import { MedicalReview } from "@/components/ui/MedicalReview";

export function GuideView({ guide: g }: { guide: Guide }) {
  const { t, b } = useLang();
  const others = guides.filter((x) => x.slug !== g.slug);
  const call = g.slug === "stroke" ? site.strokeHelpline : site.landline;

  return (
    <>
      <PageHero
        tone={g.emergency ? "alert" : "sage"}
        eyebrow={g.emergency ? t("Emergency guide", "आपत्कालीन मार्गदर्शन") : t("Health guide", "आरोग्य मार्गदर्शन")}
        title={b(g.title)}
        subtitle={b(g.tagline)}
        crumbs={[{ label: t("Health Guide", "आरोग्य मार्गदर्शन"), href: "/health-guide" }, { label: b(g.nav) }]}
      />

      {/* urgent bar */}
      <div className={g.emergency ? "bg-alert-600 text-white" : "bg-sage-700 text-white"}>
        <div className="container-x flex flex-col items-start justify-between gap-3 py-4 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-5 w-5 shrink-0" /> {b(g.callWhen)}</p>
          <a href={`tel:${call.tel}`} className="btn bg-white !py-2.5 text-ink-900 hover:scale-105"><Phone className="h-4 w-4" /> {call.display}</a>
        </div>
      </div>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <MedicalReview reviewKey={`guide:${g.slug}`} className="mb-6" />
            <Reveal><p className="text-lg leading-relaxed text-ink-700">{b(g.intro)}</p></Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{t("Warning signs", "धोक्याची लक्षणे")}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {g.warning.map((w, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }}
                    className="card flex items-start gap-3 p-5">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${g.emergency ? "bg-alert-50 text-alert-600" : "bg-sage-100 text-sage-700"}`}><HeartPulse className="h-5 w-5" /></span>
                    <span className="text-[15px] font-medium text-ink-800">{b(w)}</span>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{b(g.causesTitle)}</h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {g.causes.map((c, i) => <span key={i} className="rounded-full border border-sage-200 bg-white px-4 py-2 text-sm font-medium text-sage-800 shadow-sm">{b(c)}</span>)}
              </div>
            </Reveal>

            <div className="mt-14">
              <Reveal>
                <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{g.emergency ? t("What to do right now", "आत्ता काय करावे") : t("What you should do", "आपण काय करावे")}</h2>
              </Reveal>
              <ol className="relative mt-8 space-y-5 border-l-2 border-dashed border-sage-300 pl-8">
                {g.doSteps.map((s, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: 0.05 }} className="relative">
                    <span className={`absolute -left-[3.15rem] flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-cream ${g.emergency ? "bg-alert-600" : "bg-sage-600"}`}>{i + 1}</span>
                    <div className="card p-5 text-[15px] font-medium text-ink-800">{b(s)}</div>
                  </motion.li>
                ))}
              </ol>
            </div>

            <Reveal className="mt-14 rounded-3xl border border-alert-500/20 bg-alert-50 p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-alert-700"><Ban className="h-6 w-6" /> {t("Please do not", "हे करू नका")}</h2>
              <ul className="mt-4 space-y-3">
                {g.doNot.map((d, i) => <li key={i} className="flex gap-3 text-[15px] text-ink-800"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-alert-500" />{b(d)}</li>)}
              </ul>
            </Reveal>

            <p className="mt-8 text-xs text-ink-700/60">{t("This page gives general health information and is not a substitute for medical advice. In an emergency, call immediately.", "हे पान सर्वसाधारण आरोग्य माहिती देते आणि वैद्यकीय सल्ल्याला पर्याय नाही. आपत्कालीन स्थितीत लगेच फोन करा.")}</p>
          </div>

          {/* sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-sage-700 to-ink-800 p-7 text-white shadow-lift">
              <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15"><Icon name={g.icon} className="h-7 w-7" /></span>
              <h3 className="font-display mt-5 text-2xl font-semibold">{t("How we can help", "आम्ही कशी मदत करू शकतो")}</h3>
              <ul className="mt-5 space-y-3">
                {g.help.map((h, i) => <li key={i} className="flex gap-3 text-sm text-sage-50"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" />{b(h)}</li>)}
              </ul>
              {g.service && <Link href={`/services/${g.service}`} className="btn mt-6 w-full bg-white text-ink-900">{t("Related service", "संबंधित सेवा")} <ArrowRight className="h-4 w-4" /></Link>}
            </Reveal>

            <Reveal delay={0.1} className="card p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink-900"><Siren className="h-5 w-5 text-alert-600" /> {t("Need help now?", "आत्ता मदत हवी आहे?")}</h3>
              <a href={`tel:${call.tel}`} className="btn-alert mt-4 w-full">{call.display}</a>
              <a href={`tel:${site.landline.tel}`} className="btn-ghost mt-3 w-full">{site.landline.display}</a>
            </Reveal>

            <Reveal delay={0.15} className="card p-6">
              <h3 className="text-lg font-semibold text-ink-900">{t("More health guides", "इतर आरोग्य मार्गदर्शन")}</h3>
              <ul className="mt-3 divide-y divide-sage-100">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/health-guide/${o.slug}`} className="flex items-center justify-between py-3 text-sm font-medium text-ink-800 hover:text-sage-700">{b(o.nav)} <ArrowRight className="h-4 w-4" /></Link></li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
