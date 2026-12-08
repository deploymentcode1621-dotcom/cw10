"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarCheck, Clock, Copy, MapPin, MessageSquare, Navigation, Phone, Send, Siren } from "lucide-react";
import Link from "@/components/ui/LocalLink";
import { track } from "@/lib/analytics";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { services } from "@/data/services";
import { directionsUrl, site, smsLink, waLink } from "@/data/site";

const field = "w-full rounded-2xl border border-sage-200 bg-white px-4 py-3 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-700/40 focus:border-sage-500 focus:ring-4 focus:ring-sage-200/60";

export function ContactView() {
  const { t, b } = useLang();
  const [sent, setSent] = useState<null | { msg: string; opened: boolean }>(null);
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const msg = [
      t("Appointment request – Ashwini Neuro Care", "अपॉइंटमेंट विनंती – अश्विनी न्यूरो केअर"),
      `${t("Name", "नाव")}: ${get("name")}`,
      `${t("Phone", "फोन")}: ${get("phone")}`,
      `${t("Concern", "समस्या")}: ${get("service")}`,
      `${t("Preferred date", "पसंतीची तारीख")}: ${get("date") || "-"}`,
      `${t("Message", "संदेश")}: ${get("message") || "-"}`,
    ].join("\n");
    const win = window.open(waLink(msg), "_blank", "noopener,noreferrer");
    // Only the type of enquiry is sent to analytics — never the name, phone or message.
    track("generate_lead", { method: "whatsapp_form", concern: get("service") || "not_selected" });
    // window.open returns null when a pop-up is blocked (and always with noopener in some browsers),
    // so the fallback options below are shown in every case.
    setSent({ msg, opened: Boolean(win) });
    setCopied(false);
  };

  const copy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.msg);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const cards = [
    { icon: Phone, title: b(site.landline.label), lines: [site.landline.display, t("Primary number", "मुख्य क्रमांक")], href: `tel:${site.landline.tel}`, cls: "bg-alert-50 text-alert-600" },
    { icon: Siren, title: b(site.strokeHelpline.label), lines: [site.strokeHelpline.display], href: `tel:${site.strokeHelpline.tel}`, cls: "bg-alert-50 text-alert-600" },
    { icon: MessageSquare, title: b(site.mobile1.label), lines: [site.mobile1.display, `${b(site.mobile2.label)}: ${site.mobile2.display}`], href: waLink(), cls: "bg-sage-100 text-sage-700" },
    { icon: MapPin, title: t("Address", "पत्ता"), lines: [b(site.address), b(site.landmark)], href: directionsUrl(), cls: "bg-blush-100 text-blush-600" },
  ];


  return (
    <>
      <PageHero eyebrow={t("Contact", "संपर्क")} title={t("We are here to help", "आम्ही मदतीसाठी येथे आहोत")} subtitle={t("Call, message on WhatsApp, request an appointment or visit us at Ausa Road, Latur.", "फोन करा, व्हॉट्सॲपवर संदेश पाठवा, अपॉइंटमेंट मागा किंवा औसा रोड, लातूर येथे भेट द्या.")} crumbs={[{ label: t("Contact", "संपर्क") }]} />

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <motion.a key={i} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6 }} className="card block p-6">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${c.cls}`}><c.icon className="h-6 w-6" /></span>
                <h2 className="mt-4 text-lg font-semibold text-ink-900">{c.title}</h2>
                {c.lines.map((l, j) => <p key={j} className="mt-1 text-sm text-ink-700/85">{l}</p>)}
              </motion.a>
            ))}
          </div>

          <div id="hours" className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="card flex gap-4 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-700"><Clock className="h-6 w-6" /></span>
              <div>
                <h2 className="text-lg font-semibold text-ink-900">{t("Hours", "वेळ")}</h2>
                <ul className="mt-2 space-y-1 text-sm text-ink-700">
                  <li><b className="text-alert-700">{t("Emergency & ambulance: 24 hours, all 7 days", "आपत्कालीन सेवा व रुग्णवाहिका: २४ तास, सातही दिवस")}</b></li>
                  {site.opdHours.map((h) => <li key={h.label.en}>{b(h.label)}</li>)}
                  <li className="text-ink-700/70">{b(site.opdClosedNote)}</li>
                </ul>
              </div>
            </div>
            <div className="card flex gap-4 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-blush-600"><BadgeCheck className="h-6 w-6" /></span>
              <div>
                <h2 className="text-lg font-semibold text-ink-900">{t("Cashless insurance", "कॅशलेस इन्शूरन्स")}</h2>
                {site.insurers.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                    {site.insurers.map((n) => <li key={n} className="rounded-full bg-sage-50 px-3 py-1 font-medium text-sage-800">{n}</li>)}
                  </ul>
                ) : null}
                <p className="mt-2 text-sm text-ink-700">{t("Cashless facility is available. Please call the front desk with your policy details before admission.", "कॅशलेस सुविधा उपलब्ध आहे. प्रवेशापूर्वी पॉलिसीच्या तपशिलासह रिसेप्शनला फोन करा.")}</p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal id="appointment" className="card scroll-mt-28 p-6 sm:p-9">
              <span className="eyebrow"><CalendarCheck className="h-3.5 w-3.5" /> {t("Appointment", "अपॉइंटमेंट")}</span>
              <h2 className="font-display mt-4 text-3xl font-semibold text-ink-900">{t("Request an appointment", "अपॉइंटमेंटची विनंती करा")}</h2>
              <p className="mt-2 text-sm text-ink-700/80">{t("Fill in the details; your request opens in WhatsApp so the front desk can confirm a time. No WhatsApp? You can send it by SMS or call instead. For emergencies, please call.", "तपशील भरा; आपली विनंती व्हॉट्सॲपमध्ये उघडेल आणि रिसेप्शन वेळ निश्चित करेल. व्हॉट्सॲप नाही? एसएमएसने पाठवा किंवा फोन करा. आपत्कालीन स्थितीत कृपया फोन करा.")}</p>
              <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">{t("Patient name", "रुग्णाचे नाव")} *</span>
                  <input name="name" required autoComplete="name" className={field} placeholder={t("Full name", "पूर्ण नाव")} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">{t("Phone number", "फोन नंबर")} *</span>
                  <input name="phone" required type="tel" inputMode="tel" pattern="[0-9+\s-]{10,15}" autoComplete="tel" className={field} placeholder="98XXXXXXXX" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">{t("Concern", "समस्या")}</span>
                  <select name="service" className={field} defaultValue="">
                    <option value="" disabled>{t("Select", "निवडा")}</option>
                    {services.map((s) => <option key={s.slug} value={s.title.en}>{b(s.title)}</option>)}
                    <option value="Other">{t("Other", "इतर")}</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">{t("Preferred date", "पसंतीची तारीख")}</span>
                  <input name="date" type="date" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">{t("Message", "संदेश")}</span>
                  <textarea name="message" rows={4} className={field} placeholder={t("Briefly describe the problem", "समस्या थोडक्यात सांगा")} />
                </label>
                <label className="flex items-start gap-3 text-sm text-ink-700 sm:col-span-2">
                  <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-sage-600" />
                  <span>
                    {t("I agree that the hospital may use these details to contact me about this appointment, as described in the", "या अपॉइंटमेंटबाबत संपर्क करण्यासाठी रुग्णालय हे तपशील वापरू शकते, याला मी संमती देतो/देते. अधिक माहिती:")}{" "}
                    <Link href="/privacy-policy" className="font-semibold text-sage-700 underline">{t("Privacy Policy", "गोपनीयता धोरण")}</Link>. {t("Please do not share detailed medical records here.", "कृपया येथे सविस्तर वैद्यकीय नोंदी पाठवू नका.")}
                  </span>
                </label>
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <button type="submit" className="btn-primary"><Send className="h-4 w-4" /> {t("Send on WhatsApp", "व्हॉट्सॲपवर पाठवा")}</button>
                  <a href={`tel:${site.landline.tel}`} className="btn-ghost"><Phone className="h-4 w-4" /> {t("Call instead", "त्याऐवजी फोन करा")}</a>
                </div>
                {sent && (
                  <div role="status" className="space-y-3 rounded-2xl bg-sage-50 p-4 text-sm text-sage-900 sm:col-span-2">
                    <p className="font-semibold">
                      {sent.opened
                        ? t("WhatsApp should now be open with your request — press send there to complete it.", "आपल्या विनंतीसह व्हॉट्सॲप उघडले असेल — पूर्ण करण्यासाठी तेथे 'सेंड' दाबा.")
                        : t("WhatsApp did not open on this device.", "या डिव्हाइसवर व्हॉट्सॲप उघडले नाही.")}
                    </p>
                    <p>{t("If WhatsApp did not open or you do not use it, choose another way — your request is not lost:", "व्हॉट्सॲप उघडले नसल्यास किंवा आपण ते वापरत नसल्यास, दुसरा मार्ग निवडा — आपली विनंती हरवलेली नाही:")}</p>
                    <div className="flex flex-wrap gap-2">
                      <a href={waLink(sent.msg)} target="_blank" rel="noopener noreferrer" className="btn !py-2 bg-[#25D366] text-white"><WhatsAppIcon className="h-4 w-4" /> {t("Try WhatsApp again", "पुन्हा व्हॉट्सॲप")}</a>
                      <a href={smsLink(sent.msg)} onClick={() => track("generate_lead", { method: "sms_fallback" })} className="btn !py-2 border border-sage-300 bg-white text-ink-900"><MessageSquare className="h-4 w-4" /> {t("Send by SMS", "एसएमएसने पाठवा")}</a>
                      <a href={`tel:${site.landline.tel}`} className="btn !py-2 border border-sage-300 bg-white text-ink-900"><Phone className="h-4 w-4" /> {t("Call", "फोन")} {site.landline.display}</a>
                      <button type="button" onClick={copy} className="btn !py-2 border border-sage-300 bg-white text-ink-900"><Copy className="h-4 w-4" /> {copied ? t("Copied", "कॉपी झाले") : t("Copy request", "विनंती कॉपी करा")}</button>
                    </div>
                  </div>
                )}
              </form>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col gap-5">
              <div className="card overflow-hidden">
                <iframe title="Ashwini Accident & Neuro Care Center on Google Maps" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[340px] w-full border-0" />
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <p className="text-sm text-ink-700/85">{b(site.address)}</p>
                  <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-blush !py-2.5"><Navigation className="h-4 w-4" /> {t("Directions", "मार्ग")}</a>
                </div>
              </div>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-white shadow-lift transition hover:scale-[1.02]">
                <WhatsAppIcon className="h-12 w-12" />
                <span><b className="block text-xl">{t("Chat on WhatsApp", "व्हॉट्सॲपवर चॅट करा")}</b><span className="text-sm text-white/90">{site.mobile1.display}</span></span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
