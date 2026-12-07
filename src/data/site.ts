/**
 * Single source of truth for hospital contact details.
 * Numbers below are copied from the hospital brochure.
 */
import type { Bi } from "./bi";
export type { Bi };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinineurocarehospital.vercel.app").replace(/\/$/, "");

export const site = {
  name: { en: "Ashwini Accident & Neuro Care Center", mr: "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर" } as Bi,
  short: { en: "Ashwini Neuro Care", mr: "अश्विनी न्यूरो केअर" } as Bi,
  city: { en: "Latur, Maharashtra", mr: "लातूर, महाराष्ट्र" } as Bi,
  address: {
    en: "Sadbhavana Nagar, Ausa Road, Latur – 413512, Maharashtra",
    mr: "सद्भावना नगर, औसा रोड, लातूर – ४१३५१२, महाराष्ट्र",
  } as Bi,
  landmark: {
    en: "Beside Patil Plaza, opposite Bank of Baroda",
    mr: "पाटील प्लाझा शेजारी, बँक ऑफ बडोदा समोर",
  } as Bi,
  landline: { display: "02382-225611", tel: "+912382225611" },
  mobile1: { display: "787 5555 840", tel: "+917875555840" },
  mobile2: { display: "937 1178 367", tel: "+919371178367" },
  strokeHelpline: { display: "848284 3108", tel: "+918482843108" },
  whatsapp: "917875555840", // international format, no "+"
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ashwini+Accident+and+Neuro+Care+Center+Sadbhavana+Nagar+Ausa+Road+Latur",
  mapsEmbed:
    "https://www.google.com/maps?q=Ashwini+Accident+and+Neuro+Care+Center+Sadbhavana+Nagar+Ausa+Road+Latur&output=embed",
  justdial:
    "https://www.justdial.com/Latur/Ashwini-Accident-and-Neuro-Care-Center-Beside-Patil-Plaza-Opposite-Bank-Of-Baroda-Sadbhavana-Nagar-Ausa-Road/9999P2382-2382-180428145435-Z2J1_BZDET",
  developer: { name: "CodeWinX IT Solution", url: "https://codewinxitsolution.com" },
};

export function waLink(text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.whatsapp}${q}`;
}
