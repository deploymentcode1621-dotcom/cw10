"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { getGuide } from "@/data/guides";
import { services, type Service } from "@/data/services";
import { site } from "@/data/site";
import { CtaSection } from "@/components/home/CtaSection";

export function ServiceView({ service: s }: { service: Service }) {
  const { t, b } = useLang();
  const guide = s.guide ? getGuide(s.guide) : undefined;
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero eyebrow={t("Service", "सेवा")} title={b(s.title)} subtitle={b(s.short)} crumbs={[{ label: t("Services", "सेवा"), href: "/services" }, { label: b(s.title) }]} />
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal><p className="text-lg leading-relaxed text-ink-700">{b(s.long)}</p></Reveal>
            <Reveal className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{t("What is included", "यात काय समाविष्ट आहे")}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {s.points.map((p, i) => (
                  <motion.li key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="card flex gap-3 p-5 text-[15px] font-medium text-ink-800">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-600 text-white"><Check className="h-4 w-4" /></span>{b(p)}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
            {guide && (
              <Reveal className="mt-10">
                <Link href={`/health-guide/${guide.slug}`} className="group flex items-center justify-between gap-4 rounded-3xl border border-sage-200 bg-sage-50 p-6 transition hover:bg-sage-100">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-sage-700">{t("Health guide", "आरोग्य मार्गदर्शन")}</p>
                    <p className="font-display mt-1 text-xl font-semibold text-ink-900">{b(guide.title)}</p>
                    <p className="mt-1 text-sm text-ink-700/80">{b(guide.tagline)}</p>
                  </div>
                  <ArrowRight className="h-6 w-6 shrink-0 text-sage-700 transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            )}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-sage-700 to-ink-800 p-7 text-white shadow-lift">
              <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15"><Icon name={s.icon} className="h-7 w-7" /></span>
              <h3 className="font-display mt-5 text-2xl font-semibold">{t("Book a consultation", "तपासणीसाठी वेळ घ्या")}</h3>
              <p className="mt-2 text-sm text-sage-100/85">{t("Speak to the front desk for appointments, cashless insurance and ambulance support.", "अपॉइंटमेंट, कॅशलेस इन्शूरन्स व रुग्णवाहिकेसाठी रिसेप्शनशी संपर्क करा.")}</p>
              <a href={`tel:${site.landline.tel}`} className="btn mt-5 w-full bg-white text-ink-900"><Phone className="h-4 w-4" /> {site.landline.display}</a>
              <Link href="/contact#appointment" className="btn mt-3 w-full border border-white/30 text-white hover:bg-white/10">{t("Request appointment", "अपॉइंटमेंट मागा")}</Link>
            </Reveal>
            <Reveal delay={0.1} className="card p-6">
              <h3 className="text-lg font-semibold text-ink-900">{t("Other services", "इतर सेवा")}</h3>
              <ul className="mt-3 divide-y divide-sage-100">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/services/${o.slug}`} className="flex items-center justify-between gap-3 py-3 text-sm font-medium text-ink-800 hover:text-sage-700">{b(o.title)} <ArrowRight className="h-4 w-4 shrink-0" /></Link></li>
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
