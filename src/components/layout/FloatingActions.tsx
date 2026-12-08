"use client";

import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useLang } from "@/context/LanguageContext";
import { directionsUrl, site, waLink } from "@/data/site";

function Fab({ href, label, className, children, external }: { href: string; label: string; className: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative flex h-14 w-14 items-center justify-center rounded-full shadow-lift transition-transform duration-300 hover:scale-110 ${className}`}
    >
      {children}
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100">
        {label}
      </span>
    </a>
  );
}

/** Floating Map, Call and WhatsApp buttons. WhatsApp uses the official brand colour & glyph. */
export function FloatingActions() {
  const { t } = useLang();
  return (
    <div className="fixed bottom-5 right-4 z-40 hidden flex-col items-center gap-3 sm:right-6 md:flex">
      <Fab href={directionsUrl()} external label={t("Find us on Google Maps", "गुगल मॅपवर मार्ग पाहा")} className="bg-white text-[#EA4335] ring-1 ring-black/5">
        <MapPin className="h-6 w-6" fill="currentColor" fillOpacity={0.15} />
      </Fab>
      <Fab href={`tel:${site.landline.tel}`} label={t("Call us", "फोन करा") + ` ${site.landline.display}`} className="bg-sage-600 text-white">
        <span className="absolute inset-0 rounded-full bg-sage-500/50 animate-ripple" />
        <Phone className="relative h-6 w-6" />
      </Fab>
      <Fab href={waLink(t("Hello, I would like to know more about Ashwini Neuro Care.", "नमस्कार, मला अश्विनी न्यूरो केअर बद्दल माहिती हवी आहे."))} external label={t("Chat on WhatsApp", "व्हॉट्सॲपवर चॅट करा")} className="bg-[#25D366] text-white">
        <span className="absolute inset-0 rounded-full bg-[#25D366]/50 animate-ripple" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </Fab>
    </div>
  );
}
