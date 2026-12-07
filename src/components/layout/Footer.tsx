"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone, Siren, Sparkles } from "lucide-react";
import { AnimatedLogo } from "@/components/ui/AnimatedLogo";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { site, waLink } from "@/data/site";
import { services } from "@/data/services";
import { guides } from "@/data/guides";

export function Footer() {
  const { t, b } = useLang();
  const year = new Date().getFullYear();

  const quick = [
    { l: t("Home", "मुख्यपृष्ठ"), h: "/" },
    { l: t("About us", "आमच्याबद्दल"), h: "/about" },
    { l: t("Doctors", "डॉक्टर"), h: "/doctors" },
    { l: t("Facilities", "सुविधा"), h: "/facilities" },
    { l: t("Gallery", "गॅलरी"), h: "/gallery" },
    { l: t("Health Guide", "आरोग्य मार्गदर्शन"), h: "/health-guide" },
    { l: t("Contact & Appointment", "संपर्क व अपॉइंटमेंट"), h: "/contact" },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden bg-ink-900 text-sage-100">
      <div className="grid-dots absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-sage-500/20 blur-3xl" aria-hidden />
      <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-blush-500/10 blur-3xl" aria-hidden />

      {/* emergency strip */}
      <div className="relative border-b border-white/10 bg-gradient-to-r from-alert-700/90 via-alert-600/90 to-blush-600/80">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-base font-semibold text-white sm:text-lg">
            <Siren className="h-6 w-6 shrink-0 animate-pulse" />
            {t("Stroke or accident emergency? Do not wait — call now.", "स्ट्रोक किंवा अपघात आणीबाणी? थांबू नका — आत्ताच फोन करा.")}
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={`tel:${site.strokeHelpline.tel}`} className="btn bg-white !py-2.5 text-alert-700 hover:bg-alert-50"><Phone className="h-4 w-4" /> {t("Stroke helpline", "स्ट्रोक हेल्पलाइन")} {site.strokeHelpline.display}</a>
            <a href={`tel:${site.landline.tel}`} className="btn border border-white/50 !py-2.5 text-white hover:bg-white/10"><Phone className="h-4 w-4" /> {site.landline.display}</a>
          </div>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <AnimatedLogo size={60} />
            <div>
              <p className="font-display text-2xl font-bold text-white">{t("Ashwini Neuro Care", "अश्विनी न्यूरो केअर")}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-sage-300">{b(site.city)}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sage-100/75">
            {t(
              "Ashwini Accident & Neuro Care Center offers stroke care, head injury and accident treatment, endoscopic brain and spine surgery, a Cath Lab, MRI, CT and an air-conditioned ICU in Latur.",
              "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर येथे स्ट्रोक उपचार, हेड इंजुरी व अपघात उपचार, एन्डोस्कोपिक ब्रेन व स्पाईन सर्जरी, कॅथ लॅब, एमआरआय, सीटी आणि वातानुकुलीत आयसीयू उपलब्ध आहे."
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">NABH {t("Pre-Accredited", "प्री-ॲक्रेडिटेड")}</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">ISO 9001:2015 {t("Certified", "प्रमाणित")}</span>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">{t("Explore", "पाहा")}</h3>
          <ul className="space-y-2.5 text-sm">
            {quick.map((q) => (
              <li key={q.h}><Link href={q.h} className="text-sage-100/75 transition hover:translate-x-1 hover:text-white inline-block">{q.l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">{t("Services & Guides", "सेवा व मार्गदर्शन")}</h3>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="inline-block text-sage-100/75 transition hover:translate-x-1 hover:text-white">{b(s.title)}</Link></li>
            ))}
            {guides.slice(0, 3).map((g) => (
              <li key={g.slug}><Link href={`/health-guide/${g.slug}`} className="inline-block text-sage-100/75 transition hover:translate-x-1 hover:text-white">{b(g.nav)}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">{t("Visit & Call", "भेट द्या व संपर्क करा")}</h3>
          <ul className="space-y-3.5 text-sm text-sage-100/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" /><span>{b(site.address)}<br /><span className="text-sage-300/80">{b(site.landmark)}</span></span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" /><span className="space-x-2"><a className="hover:text-white" href={`tel:${site.landline.tel}`}>{site.landline.display}</a><span>|</span><a className="hover:text-white" href={`tel:${site.mobile1.tel}`}>{site.mobile1.display}</a><br /><a className="hover:text-white" href={`tel:${site.mobile2.tel}`}>{site.mobile2.display}</a></span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" /><span>{t("24-hour ambulance service", "२४ तास रुग्णवाहिका सेवा")}</span></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105">
            <WhatsAppIcon className="h-5 w-5" /> {t("Chat on WhatsApp", "व्हॉट्सॲपवर चॅट करा")}
          </a>
        </div>
      </div>

      {/* CodeWinX credit – slim strip */}
      <div className="container-x relative pb-6">
        <a
          href={site.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#1b1450] via-[#2a1b6e] to-[#4b1d7a] px-4 py-3 transition hover:border-white/30 sm:px-5"
          aria-label="CodeWinX IT Solution – visit website"
        >
          <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.10)_50%,transparent_70%)] bg-[length:200%_100%] animate-shimmer" aria-hidden />
          <div className="relative h-10 w-10 shrink-0">
            <span className="absolute inset-0 rounded-full border border-dashed border-fuchsia-300/50 animate-spin-slow" />
            <Image src="/images/cwxlogo.png" alt="CodeWinX IT Solution logo" fill sizes="40px" className="object-contain p-0.5" />
          </div>
          <div className="relative min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
              <Sparkles className="h-3 w-3" /> {t("Designed & developed by", "डिझाइन व डेव्हलपमेंट")}
            </p>
            <p className="font-display truncate bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-lg font-bold text-transparent">CodeWinX IT Solution</p>
          </div>
          <span className="relative hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#2a1b6e] transition group-hover:gap-2.5 sm:inline-flex">
            codewinxitsolution.com <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-1 py-3 text-center text-[11px] text-sage-200/60 sm:flex-row sm:text-left">
          <p>© {year} {t("Ashwini Neuro Care, Latur", "अश्विनी न्यूरो केअर, लातूर")}</p>
          <p>{t("Website by", "वेबसाइट")} <a href={site.developer.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-sage-100 hover:underline">CodeWinX</a></p>
        </div>
      </div>
    </footer>
  );
}
