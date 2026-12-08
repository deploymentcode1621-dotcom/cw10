"use client";

import Link from "@/components/ui/LocalLink";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CalendarCheck, CheckCircle2, GraduationCap, Phone, ScanLine, Stethoscope, Quote, Brain, ArrowDown, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { doctorPath, doctors, type Doctor } from "@/data/doctors";
import { site } from "@/data/site";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";
import { CtaSection } from "@/components/home/CtaSection";
import { cn } from "@/lib/utils";

type Tab = "treats" | "qual";

export function Profile({ d, index, asPage = false }: { d: Doctor; index: number; asPage?: boolean }) {
  const { t, b } = useLang();
  const [tab, setTab] = useState<Tab>("treats");
  const flip = index % 2 === 1;
  const accent = index % 2 === 0 ? "sage" : "blush";

  return (
    <section id={d.id} className={cn("relative scroll-mt-24 overflow-hidden py-16 sm:py-24", flip ? "bg-white" : "bg-cream")}>
      {/* giant initials watermark */}
      <span aria-hidden className={cn("font-display pointer-events-none absolute top-6 select-none text-[11rem] font-bold leading-none opacity-[0.05] sm:text-[16rem]", flip ? "left-4" : "right-4", accent === "sage" ? "text-sage-700" : "text-blush-600")}>{d.initials}</span>

      <div className={cn("container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16")}>
        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, x: flip ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}
          className={cn("relative mx-auto w-full max-w-md lg:col-span-5", flip && "lg:order-2")}
        >
          {/* offset frame */}
          <div className={cn("absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem]", accent === "sage" ? "bg-gradient-to-br from-sage-300 to-sage-500" : "bg-gradient-to-br from-blush-200 to-blush-400")} aria-hidden />
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-white bg-sage-100 shadow-lift">
            <DoctorPhoto d={d} alt={`${b(d.name)} – ${b(d.role)}, Ashwini Neuro Care, Latur`} sizes="(min-width:1024px) 30vw, 90vw" className="transition-transform duration-700 group-hover:scale-105" initialsClassName="h-40 w-40 text-6xl" />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">{t("Ashwini Neuro Care", "अश्विनी न्यूरो केअर")}</p>
              <p className="font-display text-2xl font-semibold">{b(d.role)}</p>
            </div>
          </div>
          {/* floating degree badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }}
            className={cn("absolute -top-5 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lift", flip ? "-left-3 sm:-left-6" : "-right-3 sm:-right-6")}
          >
            <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", accent === "sage" ? "bg-sage-100 text-sage-700" : "bg-blush-100 text-blush-600")}>
              {index === 0 ? <Brain className="h-5 w-5" /> : <ScanLine className="h-5 w-5" />}
            </span>
            <span className="text-xs leading-tight">
              <b className="block text-sm text-ink-900">{d.qualifications[0]?.title}</b>
              <span className="text-ink-700/70">{index === 0 ? t("Neurosurgeon", "न्यूरोसर्जन") : t("Radiologist", "रेडिओलॉजिस्ट")}</span>
            </span>
          </motion.div>
        </motion.div>

        {/* details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay: 0.1 }}
          className={cn("lg:col-span-7", flip && "lg:order-1")}
        >
          <span className={cn("inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em]", accent === "sage" ? "bg-sage-100 text-sage-700" : "bg-blush-100 text-blush-600")}>
            <Stethoscope className="h-3.5 w-3.5" /> {b(d.role)}
          </span>
          {asPage ? (
            <h1 className="font-display mt-4 text-3xl font-semibold leading-tight text-ink-900 sm:text-[2.6rem]">{b(d.name)}</h1>
          ) : (
            <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-ink-900 sm:text-[2.6rem]">
              <Link href={doctorPath(d)} className="hover:text-sage-700">{b(d.name)}</Link>
            </h2>
          )}
          <p className="mt-2 text-base font-semibold text-sage-700">{d.degrees}</p>
          {(d.registration || d.opd) && (
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-700">
              {d.registration && <div><dt className="inline font-semibold">{t("MMC Reg. No.", "एमएमसी नोंदणी क्र.")}: </dt><dd className="inline">{d.registration}</dd></div>}
              {d.opd && <div><dt className="inline font-semibold">{t("OPD", "ओपीडी")}: </dt><dd className="inline">{b(d.opd)}</dd></div>}
            </dl>
          )}

          <p className="mt-5 text-lg leading-relaxed text-ink-700">{b(d.about)}</p>

          {/* approach */}
          <div className={cn("relative mt-6 rounded-3xl border-l-4 bg-white p-5 pl-6 shadow-soft", accent === "sage" ? "border-sage-500" : "border-blush-400")}>
            <Quote className={cn("absolute -top-3 left-4 h-6 w-6 rounded-full bg-white p-1", accent === "sage" ? "text-sage-500" : "text-blush-500")} aria-hidden />
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-700/60">{t("Approach to care", "उपचारांचा दृष्टिकोन")}</p>
            <p className="font-display mt-1 text-lg italic leading-snug text-ink-900">{b(d.quote)}</p>
          </div>

          {/* highlights */}
          <div className="mt-6 flex flex-wrap gap-2">
            {d.highlights.map((h, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-sage-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-ink-800">
                <Award className="h-4 w-4 text-blush-500" /> {b(h)}
              </span>
            ))}
          </div>

          {/* tabs */}
          <div className="mt-8">
            <div className="inline-flex rounded-full border border-sage-100 bg-sage-50 p-1" role="tablist">
              {([
                { k: "treats" as const, l: t("Treats & expertise", "उपचार व कौशल्य"), i: CheckCircle2 },
                { k: "qual" as const, l: t("Qualifications", "शैक्षणिक पात्रता"), i: GraduationCap },
              ]).map((o) => (
                <button key={o.k} type="button" role="tab" aria-selected={tab === o.k} onClick={() => setTab(o.k)}
                  className={cn("relative isolate flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors", tab === o.k ? "text-white" : "text-sage-800 hover:text-sage-900")}
                >
                  {tab === o.k && <motion.span layoutId={`doc-tab-${d.id}`} className="absolute inset-0 -z-10 rounded-full bg-sage-600" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <o.i className="h-4 w-4" /> {o.l}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-5">
                {tab === "treats" ? (
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {d.treats.map((x, i) => (
                      <li key={i} className="flex gap-2.5 rounded-2xl bg-white p-3.5 text-[15px] text-ink-800 shadow-sm ring-1 ring-sage-100">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-500" /> {b(x)}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ol className="relative space-y-4 border-l-2 border-sage-200 pl-6">
                    {d.qualifications.map((q, i) => (
                      <li key={i} className="relative">
                        <span className="absolute -left-[33px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-sage-500 ring-2 ring-sage-200" />
                        <p className="font-display text-lg font-semibold text-ink-900">{q.title}</p>
                        <p className="text-sm text-ink-700/80">{b(q.detail)}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact#appointment" className="btn-blush"><CalendarCheck className="h-4 w-4" /> {t("Book appointment", "अपॉइंटमेंट घ्या")}</Link>
            <a href={`tel:${site.landline.tel}`} className="btn-ghost"><Phone className="h-4 w-4" /> {site.landline.display}</a>
            {!asPage && <Link href={doctorPath(d)} className="btn-ghost">{t("Full profile", "संपूर्ण माहिती")} <ArrowRight className="h-4 w-4" /></Link>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function DoctorsView() {
  const { t, b } = useLang();
  return (
    <>
      {/* hero: split intro with quick-jump cards */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="grid-dots absolute inset-0 opacity-[0.07]" aria-hidden />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sage-500/25 blur-3xl" aria-hidden />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-blush-500/20 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-end gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-sage-200/70">
              <Link href="/" className="hover:text-white">{t("Home", "मुख्यपृष्ठ")}</Link> <span className="mx-1">/</span> <span className="text-white">{t("Doctors", "डॉक्टर")}</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sage-200">{t("Our doctors", "आमचे डॉक्टर")}</span>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              {t("Two specialists.", "दोन तज्ञ.")} <span className="bg-gradient-to-r from-sage-200 to-blush-300 bg-clip-text text-transparent">{t("One team, from scan to surgery.", "स्कॅनपासून शस्त्रक्रियेपर्यंत एकच टीम.")}</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-sage-100/80">{t("A neurosurgeon and a radiologist working side by side, so diagnosis and treatment decisions happen in minutes, not days.", "न्यूरोसर्जन व रेडिओलॉजिस्ट एकत्र काम करतात, त्यामुळे निदान व उपचारांचे निर्णय दिवसांत नव्हे तर मिनिटांत होतात.")}</p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {doctors.map((d, i) => (
              <motion.a
                key={d.id}
                href={`#${d.id}`}
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.1 }}
                className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-sage-100">
                  <DoctorPhoto d={d} alt={b(d.name)} sizes="64px" initialsClassName="h-16 w-16 text-xl ring-0 shadow-none" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{b(d.name)}</span>
                  <span className="block text-xs text-sage-200/80">{b(d.role)}</span>
                </span>
                <ArrowDown className="h-4 w-4 shrink-0 text-sage-200 transition group-hover:translate-y-0.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {doctors.map((d, i) => <Profile key={d.id} d={d} index={i} />)}

      {/* how they work together */}
      <section className="section-y bg-gradient-to-b from-sage-50 to-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{t("Working together", "एकत्रित कार्य")}</span>
            <h2 className="font-display mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">{t("How your case moves between our doctors", "आपला उपचार डॉक्टरांमध्ये कसा पुढे जातो")}</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              { n: "01", h: t("Arrive", "दाखल"), p: t("Emergency team stabilises the patient on arrival.", "आपत्कालीन टीम रुग्णाला आल्याबरोबर स्थिर करते.") },
              { n: "02", h: t("Scan", "स्कॅन"), p: t("CT / MRI done in the same building within minutes.", "त्याच इमारतीत काही मिनिटांत सीटी / एमआरआय.") },
              { n: "03", h: t("Report", "अहवाल"), p: t("Radiologist reports and discusses findings with the neurosurgeon.", "रेडिओलॉजिस्ट अहवाल देऊन न्यूरोसर्जनशी चर्चा करतात.") },
              { n: "04", h: t("Treat", "उपचार"), p: t("Surgery, Cath Lab procedure or ICU care — then physiotherapy.", "शस्त्रक्रिया, कॅथ लॅब प्रक्रिया किंवा आयसीयू — नंतर फिजीओथेरपी.") },
            ].map((s, i) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card relative p-6">
                <span className="font-display text-4xl font-bold text-sage-200">{s.n}</span>
                <h3 className="font-display mt-2 text-xl font-semibold text-ink-900">{s.h}</h3>
                <p className="mt-2 text-sm text-ink-700/80">{s.p}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
