"use client";

import Link from "@/components/ui/LocalLink";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Phone, Siren } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { bi, type Bi } from "@/data/bi";
import type { IconKey } from "@/data/services";

interface Row {
  id: string;
  icon: IconKey;
  symptom: Bi;
  urgent: boolean;
  headline: Bi;
  text: Bi;
  guide: string;
  call: { tel: string; display: string };
}

const rows: Row[] = [
  {
    id: "stroke", icon: "brain", urgent: true,
    symptom: bi("Face drooping, arm weakness or slurred speech", "चेहरा झुकणे, हात कमजोर होणे किंवा बोलणे अडखळणे"),
    headline: bi("Possible stroke — act now", "संभाव्य स्ट्रोक — आत्ताच कृती करा"),
    text: bi("These are warning signs of a stroke. Note the time, call the stroke helpline immediately and do not give food or water.", "ही स्ट्रोकची धोक्याची लक्षणे आहेत. वेळ लिहून ठेवा, लगेच स्ट्रोक हेल्पलाइनवर फोन करा आणि अन्न-पाणी देऊ नका."),
    guide: "stroke", call: site.strokeHelpline,
  },
  {
    id: "injury", icon: "ambulance", urgent: true,
    symptom: bi("Head injury or road accident", "डोक्याला मार किंवा रस्ते अपघात"),
    headline: bi("Needs urgent assessment", "तातडीची तपासणी आवश्यक"),
    text: bi("Keep the person still, support the neck and call for an ambulance. A CT scan and neurosurgeon's review may be needed.", "रुग्णाला हलवू नका, मान स्थिर ठेवा आणि रुग्णवाहिका बोलवा. सीटी स्कॅन व न्यूरोसर्जनची तपासणी आवश्यक असू शकते."),
    guide: "head-injury", call: site.landline,
  },
  {
    id: "fits", icon: "zap", urgent: false,
    symptom: bi("Fits, seizures or sudden blackouts", "फिट्स, झटके किंवा अचानक बेशुद्ध होणे"),
    headline: bi("Keep them safe and time it", "सुरक्षित ठेवा आणि वेळ मोजा"),
    text: bi("Clear the area, cushion the head and turn them on their side after the jerking stops. Call an ambulance if it lasts over 5 minutes.", "आजूबाजूची जागा मोकळी करा, डोक्याखाली मऊ वस्तू ठेवा आणि झटके थांबल्यावर कुशीवर वळवा. ५ मिनिटांपेक्षा जास्त चालल्यास रुग्णवाहिका बोलवा."),
    guide: "epilepsy", call: site.landline,
  },
  {
    id: "spine", icon: "bone", urgent: false,
    symptom: bi("Neck or back pain with numbness or weak legs", "मान / पाठदुखीसह बधिरता किंवा पायात कमजोरी"),
    headline: bi("Spine consultation advised", "मणक्याची तपासणी आवश्यक"),
    text: bi("Nerve pressure from a disc or spinal narrowing is a common cause. Book a consultation; seek urgent help if bladder or bowel control is lost.", "डिस्क किंवा मणक्याच्या अरुंदतेमुळे नसांवर दाब येणे हे सामान्य कारण आहे. तपासणी करून घ्या; लघवी/शौच नियंत्रण गेल्यास तातडीने मदत घ्या."),
    guide: "spine", call: site.landline,
  },
  {
    id: "headache", icon: "activity", urgent: false,
    symptom: bi("Headache that keeps worsening, with vomiting", "उलट्यांसह सतत वाढणारी डोकेदुखी"),
    headline: bi("Get it scanned and examined", "तपासणी व स्कॅन करून घ्या"),
    text: bi("A new or worsening headache with vomiting, vision change or fits should be examined, often with an MRI.", "उलट्या, दृष्टीतील बदल किंवा फिट्ससह नवीन किंवा वाढणारी डोकेदुखीची तपासणी आवश्यक आहे, अनेकदा एमआरआय केला जातो."),
    guide: "brain-tumour", call: site.landline,
  },
  {
    id: "nerve", icon: "waves", urgent: false,
    symptom: bi("Dizziness, hand tremor or tingling", "चक्कर, हात थरथरणे किंवा मुंग्या"),
    headline: bi("A nerve check can find the cause", "नसांच्या तपासणीतून कारण समजू शकते"),
    text: bi("Dizziness, tremor and tingling can come from the brain, nerves or spine. Examination with MRI, EEG or EMG helps.", "चक्कर, थरथर व मुंग्या मेंदू, नसा किंवा मणक्यामुळे येऊ शकतात. एमआरआय, ईईजी किंवा ईएमजी तपासणी उपयुक्त ठरते."),
    guide: "spine", call: site.landline,
  },
];

export function SymptomNavigator() {
  const { t, b } = useLang();
  const [active, setActive] = useState(rows[0].id);
  const row = rows.find((r) => r.id === active) ?? rows[0];

  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("Symptom guide", "लक्षण मार्गदर्शक")}
          title={t("What are you or your family feeling?", "आपल्याला किंवा कुटुंबातील सदस्याला काय जाणवत आहे?")}
          subtitle={t("Tap a symptom to see what to do and which care may help. This is guidance, not a diagnosis.", "लक्षणावर टॅप करा आणि काय करावे व कोणते उपचार उपयुक्त ठरतील ते पाहा. हे मार्गदर्शन आहे, निदान नाही.")}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div role="tablist" aria-label="Symptoms" className="grid gap-3">
            {rows.map((r) => {
              const on = r.id === active;
              return (
                <button key={r.id} role="tab" aria-selected={on} onClick={() => setActive(r.id)}
                  className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${on ? "border-sage-400 bg-sage-50 shadow-soft" : "border-sage-100 bg-cream hover:border-sage-300 hover:bg-sage-50/60"}`}>
                  {on && <motion.span layoutId="sym-bar" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-sage-500 to-blush-400" />}
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition ${on ? "bg-sage-600 text-white" : "bg-white text-sage-700"}`}><Icon name={r.icon} className="h-6 w-6" /></span>
                  <span className="flex-1 text-[15px] font-semibold text-ink-900">{b(r.symptom)}</span>
                  {r.urgent && <span className="rounded-full bg-alert-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-alert-600">{t("Urgent", "तातडीचे")}</span>}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div key={row.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}
                className={`relative h-full overflow-hidden rounded-[2rem] p-8 sm:p-10 ${row.urgent ? "bg-gradient-to-br from-alert-600 to-alert-700 text-white" : "bg-gradient-to-br from-sage-700 to-ink-800 text-white"}`}>
                <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 animate-ripple" aria-hidden />
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
                  {row.urgent && <Siren className="h-3.5 w-3.5" />} {row.urgent ? t("Emergency", "आपत्कालीन") : t("Consultation advised", "तपासणी आवश्यक")}
                </span>
                <h3 className="font-display mt-5 text-3xl font-semibold sm:text-4xl">{b(row.headline)}</h3>
                <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">{b(row.text)}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`tel:${row.call.tel}`} className="btn bg-white text-ink-900 hover:scale-105"><Phone className="h-4 w-4" /> {row.call.display}</a>
                  <Link href={`/health-guide/${row.guide}`} className="btn border border-white/40 text-white hover:bg-white/10">{t("Read the guide", "मार्गदर्शन वाचा")} <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
