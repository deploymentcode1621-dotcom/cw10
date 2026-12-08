"use client";

import Image from "next/image";
import Link from "@/components/ui/LocalLink";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Phone, PhoneCall, Siren } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { bi } from "@/data/bi";

export const befast = [
  { k: "B", title: bi("Balance", "तोल"), text: bi("Sudden loss of balance, dizziness or trouble walking.", "अचानक तोल जाणे, चक्कर येणे किंवा चालण्यास त्रास होणे.") },
  { k: "E", title: bi("Eyes", "डोळे"), text: bi("Sudden blurred, double or lost vision in one or both eyes.", "एका किंवा दोन्ही डोळ्यांनी अचानक अंधुक, दुहेरी दिसणे किंवा दिसणे बंद होणे.") },
  { k: "F", title: bi("Face drooping", "चेहरा झुकणे"), text: bi("One side of the face droops or feels numb. Ask the person to smile.", "चेहऱ्याची एक बाजू झुकते किंवा बधिर होते. रुग्णाला हसायला सांगा.") },
  { k: "A", title: bi("Arm weakness", "हातात कमजोरी"), text: bi("One arm or leg is weak. Ask the person to raise both arms.", "एक हात किंवा पाय कमजोर होतो. रुग्णाला दोन्ही हात वर उचलायला सांगा.") },
  { k: "S", title: bi("Speech difficulty", "बोलण्यात अडचण"), text: bi("Slurred or strange speech, or trouble understanding.", "बोलणे अडखळणे, विचित्र बोलणे किंवा समजण्यात अडचण.") },
  { k: "T", title: bi("Time to act", "तात्काळ कृती"), text: bi("Any one sign? Call the helpline now and note the time.", "यातील एक लक्षण दिसले? आत्ताच हेल्पलाइनवर फोन करा आणि वेळ लिहून ठेवा.") },
];

export function StrokeSection() {
  const { t, b } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % befast.length), 2600);
    return () => clearInterval(id);
  }, [paused]);

  const steps = [
    { n: 1, title: t("Spot the signs", "लक्षणे ओळखा"), text: t("Use B-E-F-A-S-T.", "बी-ई-एफ-ए-एस-टी वापरा.") },
    { n: 2, title: t("Note the time", "वेळ लिहा"), text: t("When did it begin?", "लक्षणे केव्हा सुरू झाली?") },
    { n: 3, title: t("Call immediately", "लगेच फोन करा"), text: `${site.strokeHelpline.display}` },
    { n: 4, title: t("Reach the hospital", "रुग्णालयात पोहोचा"), text: t("Lie down, nothing by mouth.", "झोपवा, तोंडाने काही नको.") },
  ];

  return (
    <section id="stroke" className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-20 lg:py-28">
      <div className="grid-dots absolute inset-0 opacity-[0.08]" aria-hidden />
      <motion.div aria-hidden className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-alert-500/20 blur-3xl" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sage-500/20 blur-3xl" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow={t("Stroke awareness", "स्ट्रोक जनजागृती")}
          title={t("Know the sudden signs of a stroke", "स्ट्रोकची अचानक दिसणारी लक्षणे जाणून घ्या")}
          subtitle={t("A stroke is a brain emergency. Recognising it early and reaching a stroke-ready hospital fast can protect life and function.", "स्ट्रोक ही मेंदूची आपत्कालीन स्थिती आहे. लवकर ओळखून स्ट्रोक उपचार सुविधा असलेल्या रुग्णालयात तातडीने पोहोचल्यास जीव व कार्यक्षमता वाचू शकते.")}
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          {/* BE FAST */}
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="grid grid-cols-6 gap-2 sm:gap-3">
              {befast.map((x, idx) => (
                <button key={x.k} onClick={() => { setI(idx); setPaused(true); }} aria-label={b(x.title)} aria-pressed={i === idx}
                  className={`relative aspect-[4/5] overflow-hidden rounded-2xl border text-3xl font-bold transition-all duration-300 sm:text-5xl font-display ${i === idx ? "border-alert-500 bg-alert-600 text-white shadow-[0_0_40px_rgba(224,65,63,0.5)] -translate-y-2" : "border-white/10 bg-white/5 text-white/40 hover:bg-white/10"}`}>
                  {x.k}
                  {i === idx && <motion.span layoutId="bf-bar" className="absolute bottom-0 left-0 h-1 w-full bg-white/80" />}
                </button>
              ))}
            </div>

            <div className="relative mt-6 min-h-[170px] rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">{befast[i].k} · {t("Warning sign", "धोक्याचे लक्षण")}</p>
                  <h3 className="font-display mt-2 text-3xl font-semibold">{b(befast[i].title)}</h3>
                  <p className="mt-3 text-lg text-sage-100/85">{b(befast[i].text)}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${site.strokeHelpline.tel}`} className="btn-alert text-base"><Siren className="h-5 w-5" /> {t("Stroke helpline", "स्ट्रोक हेल्पलाइन")} · {site.strokeHelpline.display}</a>
              <Link href="/health-guide/stroke" className="btn border border-white/25 text-white hover:bg-white/10">{t("Full stroke guide", "संपूर्ण स्ट्रोक मार्गदर्शन")} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>

          {/* visual */}
          <Reveal className="relative mx-auto w-full max-w-md">
            <motion.div className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-alert-500/30 blur-3xl" animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.95, 1.1, 0.95] }} transition={{ duration: 2.4, repeat: Infinity }} />
            {[0, 1, 2].map((r) => (
              <span key={r} className="absolute inset-0 m-auto h-2/3 w-2/3 rounded-full border border-alert-500/40 animate-ripple" style={{ animationDelay: `${r * 0.85}s` }} />
            ))}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-white to-sage-50 p-3 shadow-lift">
              <Image src="/images/brain.png" alt="Illustration of the brain showing the area affected by a stroke" width={612} height={408} className="h-auto w-full rounded-[2rem]" />
            </div>
            <div className="card absolute -bottom-6 -left-2 flex items-center gap-3 !bg-white px-4 py-3 text-ink-900 sm:-left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-alert-50 text-alert-600"><Clock className="h-5 w-5" /></span>
              <span className="text-xs leading-tight"><b className="block text-base">{t("Time is brain", "वेळ म्हणजे मेंदू")}</b>{t("Treatment works best when started early", "लवकर उपचार सुरू केल्यास अधिक फायदा")}</span>
            </div>
          </Reveal>
        </div>

        {/* what to do */}
        <div className="mt-24">
          <h3 className="font-display text-center text-2xl font-semibold sm:text-3xl">{t("If a stroke happens: 4 steps", "स्ट्रोक झाल्यास: ४ पायऱ्या")}</h3>
          <div className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-sage-400 via-blush-400 to-alert-500 lg:block"
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
            {steps.map((s, idx) => (
              <Reveal key={s.n} delay={idx * 0.12} className="relative text-center">
                <div className={`relative mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold font-display ${s.n === 3 ? "bg-alert-600 shadow-[0_0_30px_rgba(224,65,63,0.6)]" : "bg-sage-600"}`}>
                  {s.n === 3 ? <PhoneCall className="h-7 w-7" /> : s.n}
                  {s.n === 3 && <span className="absolute inset-0 rounded-full bg-alert-500/60 animate-ripple" />}
                </div>
                <p className="mt-4 text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-sage-100/75">{s.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-sm text-sage-200/80">
            <Phone className="h-4 w-4 shrink-0" /> {t("Do not wait for symptoms to pass. Do not give food, water or medicine unless a doctor advises.", "लक्षणे आपोआप जाण्याची वाट पाहू नका. डॉक्टरांनी सांगितल्याशिवाय अन्न, पाणी किंवा औषध देऊ नका.")}
          </p>
        </div>
      </div>
    </section>
  );
}
