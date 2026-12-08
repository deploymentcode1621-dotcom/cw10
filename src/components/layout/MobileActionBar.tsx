"use client";

import { Navigation, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { directionsUrl, site, waLink } from "@/data/site";

/** Mobile only: fixed bottom bar so Call / WhatsApp / Directions are always one tap away. */
export function MobileActionBar() {
  const { t } = useLang();
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[12px] font-bold leading-tight";
  return (
    <nav
      aria-label={t("Quick actions", "त्वरित संपर्क")}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/10 bg-white shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={`tel:${site.landline.tel}`} className={`${item} bg-alert-600 text-white`} aria-label={`${t("Call 24-hour emergency", "२४ तास आपत्कालीन फोन")} ${site.landline.display}`}>
        <Phone className="h-5 w-5" />
        {t("Call 24h", "फोन २४ तास")}
      </a>
      <a href={waLink(t("Hello, I would like to book an appointment.", "नमस्कार, मला अपॉइंटमेंट घ्यायची आहे."))} target="_blank" rel="noopener noreferrer" className={`${item} bg-[#25D366] text-white`}>
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
      <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className={`${item} bg-white text-ink-900`}>
        <Navigation className="h-5 w-5 text-blush-600" />
        {t("Directions", "मार्ग")}
      </a>
    </nav>
  );
}
