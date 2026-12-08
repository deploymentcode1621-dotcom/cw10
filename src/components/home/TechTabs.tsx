"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { bi } from "@/data/bi";
import type { IconKey } from "@/data/services";

const tabs: { id: string; icon: IconKey; label: ReturnType<typeof bi>; machine: string; blurb: ReturnType<typeof bi>; points: ReturnType<typeof bi>[]; image?: string }[] = [
  {
    id: "mri", icon: "scan", label: bi("1.5 T MRI", "१.५ टी एमआरआय"), machine: "Siemens MAGNETOM Sempra (Germany)",
    blurb: bi("Detects a stroke early because a blocked brain vessel can be identified straight away, so treatment can start without delay.", "मेंदूची रक्तवाहिनी बंद झाल्याचे लगेच समजते, त्यामुळे स्ट्रोकचे लवकर निदान होऊन उपचार विनाविलंब सुरू करता येतात."),
    points: [
      bi("Brain bleeding caused by high blood pressure; vessel defects", "उच्च रक्तदाबामुळे मेंदूत होणारा रक्तस्राव; रक्तवाहिन्यांमधील दोष"),
      bi("All spine diseases, disc prolapse, spinal TB, cancer", "मणक्याचे सर्व आजार, डिस्क प्रोलॅप्स, मणक्याचा क्षयरोग, कॅन्सर"),
      bi("Cancer of brain, breast, liver, kidney, uterus and more", "मेंदू, स्तन, लिव्हर, किडनी, गर्भाशय इत्यादींच्या कॅन्सरचे निदान"),
      bi("Joints: osteo-arthritis, ligament tear, cartilage, synovitis", "सांधे: ऑस्टिओ-आर्थरायटिस, लिगामेंट टीअर, कार्टिलेज, सायनोव्हायटिस"),
      bi("Epilepsy, facial palsy, trigeminal neuralgia", "एपिलेप्सी, फेशियल पाल्सी, ट्रायजेमिनल न्यूरॅल्जिया"),
      bi("Spectroscopy, CSF flow, BOLD fMRI, fibre tractography", "स्पेक्ट्रोस्कोपी, सीएसएफ फ्लो, बोल्ड एफएमआरआय, फायबर ट्रॅक्टोग्राफी"),
    ],
  },
  {
    id: "cath", icon: "activity", label: bi("Cath Lab & DSA", "कॅथ लॅब व डीएसए"), machine: "Philips Azurion 5M20",
    blurb: bi("Digital Subtraction Angiography lets doctors see inside blood vessels and treat blockages, aneurysms and malformations.", "डिजिटल सबट्रॅक्शन अँजिओग्राफीमुळे रक्तवाहिन्यांच्या आत पाहता येते आणि अडथळे, अन्युरिझम व मॅलफॉर्मेशनवर उपचार करता येतात."),
    points: [
      bi("Blockages in vessels that supply the brain", "मेंदूला पुरवठा करणाऱ्या रक्तवाहिन्यांतील अडथळे"),
      bi("Aneurysm (bulging vessel) and AV malformation", "अन्युरिझम (नसांचा फुगवटा) व एव्ही मॅलफॉर्मेशन (नसांची गुंतागुंत)"),
      bi("Cardiac angiography", "कार्डियाक अँजिओग्राफी"),
      bi("Carotid artery stenosis, pulmonary embolism", "कॅरोटिड आर्टरी स्टेनोसिस, पल्मोनरी एम्बोलिझम"),
      bi("Acute limb ischaemia, renal artery stenosis", "ॲक्यूट लिंब इस्केमिया, रीनल आर्टरी स्टेनोसिस"),
    ],
    image: "/images/cathlab-team.jpg",
  },
  {
    id: "ct", icon: "waves", label: bi("High-speed CT", "हाय-स्पीड सीटी"), machine: "Siemens SOMATOM (Germany) · Multislice",
    blurb: bi("Fast answers in head injury: bleeding inside the skull, fractures of the skull and spine, and detailed 3D views of bones and joints.", "हेड इंजुरीमध्ये त्वरित निदान: कवटीतील रक्तस्राव, कवटी व मणक्याचे फ्रॅक्चर आणि हाडे व सांध्यांचे सविस्तर ३डी चित्र."),
    points: [
      bi("Extra-dural / subdural haemorrhage, intracerebral haematoma, intraventricular & subarachnoid haemorrhage", "एक्स्ट्रा-ड्युरल / सबड्युरल हेमरेज, इंट्रासेरेब्रल हेमॅटोमा, इंट्रा-व्हेंट्रिक्युलर व सब-ॲरॅक्नॉइड हेमरेज"),
      bi("Skull and spine fractures", "मेंदूच्या कवटीचे, मणक्याचे फ्रॅक्चर"),
      bi("3D-CT: face, mandible, maxilla, nasal bones, orbit", "३डी-सीटी: चेहरा, मँडिबल, मॅक्सिला, नाकाची हाडे, ऑर्बिट"),
      bi("3D-CT: knee, ankle, shoulder, elbow, foot, wrist", "३डी-सीटी: गुडघा, घोटा, खांदा, कोपर, पाऊल, मनगट"),
      bi("CT-Thorax / HRCT for lungs; CT-PNS for sinuses", "फुफ्फुसांसाठी सीटी-थोरॅक्स / एचआरसीटी; सायनससाठी सीटी-पीएनएस"),
    ],
  },
];

export function TechTabs() {
  const { t, b } = useLang();
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find((x) => x.id === active) ?? tabs[0];

  return (
    <section className="section-y relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("Advanced diagnostics", "अद्ययावत तपासणी सुविधा")}
          title={t("Seeing clearly is the first step to treating well", "स्पष्ट निदान हीच योग्य उपचारांची पहिली पायरी")}
          subtitle={t("Choose a machine to explore what it can detect.", "यंत्र निवडा आणि त्यातून काय तपासता येते ते पाहा.")}
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3" role="tablist">
          {tabs.map((x) => (
            <button key={x.id} role="tab" aria-selected={active === x.id} onClick={() => setActive(x.id)}
              className={`relative flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${active === x.id ? "text-white" : "bg-white text-sage-800 shadow-soft hover:bg-sage-50"}`}>
              {active === x.id && <motion.span layoutId="tech-pill" className="absolute inset-0 rounded-full bg-sage-600" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span className="relative flex items-center gap-2"><Icon name={x.icon} className="h-4 w-4" /> {b(x.label)}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}
            className="card mt-8 grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[260px] bg-gradient-to-br from-sage-700 to-ink-800 p-8 text-white sm:p-10">
              {tab.image && <Image src={tab.image} alt="Cath Lab team with the Philips Azurion 5M20 DSA machine at Ashwini Neuro Care, Latur" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover opacity-30 mix-blend-luminosity" />}
              <div className="relative">
                <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15"><Icon name={tab.icon} className="h-8 w-8" /></span>
                <h3 className="font-display mt-6 text-3xl font-semibold">{b(tab.label)}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-sage-200">{tab.machine}</p>
                <p className="mt-5 text-base leading-relaxed text-sage-50/90">{b(tab.blurb)}</p>
              </div>
            </div>
            <ul className="grid content-center gap-3 p-8 sm:p-10">
              {tab.points.map((p, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i }} className="flex gap-3 text-[15px] text-ink-800">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700"><Check className="h-3.5 w-3.5" /></span>
                  {b(p)}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
