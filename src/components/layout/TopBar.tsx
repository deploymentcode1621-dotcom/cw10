"use client";

import { Phone, Siren } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { site } from "@/data/site";

export function TopBar() {
  const { t, b } = useLang();
  return (
    <div className="relative z-50 bg-ink-900 text-[13px] text-sage-100">
      <div className="container-x flex items-center justify-between gap-3 py-2">
        <a href={`tel:${site.strokeHelpline.tel}`} className="group flex min-w-0 items-center gap-2 font-medium">
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-alert-500/60 animate-ripple" />
            <Siren className="relative h-3.5 w-3.5 text-alert-500" />
          </span>
          <span className="truncate">
            <span className="hidden sm:inline">{t("Stroke emergency? Call the helpline", "स्ट्रोक आपत्कालीन स्थिती? हेल्पलाइनवर फोन करा")}: </span>
            <span className="sm:hidden">{t("Stroke helpline", "स्ट्रोक हेल्पलाइन")}: </span>
            <strong className="text-white group-hover:underline">{site.strokeHelpline.display}</strong>
          </span>
        </a>
        <div className="hidden items-center gap-5 md:flex">
          <span className="text-sage-200/80">{b(site.city)} · {t("24-hour ambulance", "२४ तास रुग्णवाहिका")}</span>
          <a href={`tel:${site.landline.tel}`} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="h-3.5 w-3.5" /> {site.landline.display}
          </a>
        </div>
      </div>
    </div>
  );
}
