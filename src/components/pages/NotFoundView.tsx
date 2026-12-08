"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowRight, Home, Phone, Siren } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { site } from "@/data/site";
import { services } from "@/data/services";

/** Helpful 404: emergency numbers first, then the most useful links. */
export function NotFoundView() {
  const { t, b } = useLang();
  return (
    <section className="container-x section-y text-center">
      <p className="font-display text-7xl font-bold text-sage-300">404</p>
      <h1 className="font-display mt-4 text-3xl font-semibold text-ink-900">{t("Page not found", "पृष्ठ सापडले नाही")}</h1>
      <p className="mx-auto mt-3 max-w-xl text-ink-700/80">
        {t("The page you are looking for has moved or does not exist. If this is an emergency, please call now.", "आपण शोधत असलेले पृष्ठ हलवले आहे किंवा अस्तित्वात नाही. आपत्कालीन स्थिती असल्यास आत्ताच फोन करा.")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={`tel:${site.landline.tel}`} className="btn-alert"><Phone className="h-4 w-4" /> {b(site.landline.label)}: {site.landline.display}</a>
        <a href={`tel:${site.strokeHelpline.tel}`} className="btn border border-alert-600 text-alert-700"><Siren className="h-4 w-4" /> {b(site.strokeHelpline.label)}: {site.strokeHelpline.display}</a>
        <Link href="/" className="btn-primary"><Home className="h-4 w-4" /> {t("Home", "मुख्यपृष्ठ")}</Link>
      </div>
      <div className="mx-auto mt-12 max-w-3xl text-left">
        <h2 className="text-center text-lg font-semibold text-ink-900">{t("Popular pages", "महत्त्वाची पृष्ठे")}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {[...services.slice(0, 4).map((s) => ({ href: `/services/${s.slug}`, label: b(s.title) })),
            { href: "/doctors", label: t("Our doctors", "आमचे डॉक्टर") },
            { href: "/contact", label: t("Contact & appointment", "संपर्क व अपॉइंटमेंट") }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="card flex items-center justify-between p-4 text-sm font-semibold text-ink-800 hover:text-sage-700">
                {l.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
