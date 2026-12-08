/**
 * Single source of truth for hospital contact details (name, address, phone = "NAP"),
 * opening hours, accreditations, social profiles and insurance partners.
 *
 * Google cross-checks NAP across the web. Every page, the footer, the contact page and
 * the JSON-LD schema read from THIS file, so change a value here once and it changes everywhere.
 *
 * Items marked  TODO(hospital)  must be confirmed by the hospital before launch.
 * See HOSPITAL-INPUT-NEEDED.md in the project root for the full list.
 */
import type { Bi } from "./bi";
export type { Bi };

/** The one official domain. Set NEXT_PUBLIC_SITE_URL in Vercel; the fallback is the same domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinineurocarecenterlatur.com").replace(/\/$/, "");

export interface Phone {
  display: string;
  /** international format for tel: links */
  tel: string;
  label: Bi;
}

export interface HoursRow {
  /** schema.org day names */
  days: ("Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday")[];
  opens: string; // "HH:MM" 24h
  closes: string; // "HH:MM" 24h
  label: Bi;
}

export interface Accreditation {
  name: string;
  label: Bi;
  /** Badge is shown ONLY when the hospital has confirmed a valid, current certificate. */
  confirmed: boolean;
  certificateNo?: string;
  validUntil?: string; // e.g. "2027-03-31"
}

export const site = {
  name: { en: "Ashwini Accident & Neuro Care Center", mr: "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर" } as Bi,
  short: { en: "Ashwini Neuro Care", mr: "अश्विनी न्यूरो केअर" } as Bi,
  city: { en: "Latur, Maharashtra", mr: "लातूर, महाराष्ट्र" } as Bi,

  // TODO(hospital): confirm "Sadbhavana Nagar" vs "Mantri Nagar" (a public directory lists Mantri Nagar)
  // and make this text identical to the Google Business Profile.
  addressParts: {
    street: "Sadbhavana Nagar, Ausa Road",
    streetMr: "सद्भावना नगर, औसा रोड",
    locality: "Latur",
    region: "Maharashtra",
    postalCode: "413512",
    country: "IN",
  },
  address: {
    en: "Sadbhavana Nagar, Ausa Road, Latur – 413512, Maharashtra",
    mr: "सद्भावना नगर, औसा रोड, लातूर – ४१३५१२, महाराष्ट्र",
  } as Bi,
  landmark: {
    en: "Beside Patil Plaza, opposite Bank of Baroda",
    mr: "पाटील प्लाझा शेजारी, बँक ऑफ बडोदा समोर",
  } as Bi,
  /** TODO(hospital): latitude / longitude of the main gate (copy from the Google Business Profile). Leave null to omit from schema. */
  geo: null as null | { lat: number; lng: number },

  // ── Phones ───────────────────────────────────────────────────────────────
  // TODO(hospital): confirm the primary number matches the Google Business Profile,
  // and confirm the labels of the other numbers.
  /** PRIMARY number: 24-hour emergency & ambulance. Used in the header, sticky bar, schema. */
  landline: { display: "02382-225611", tel: "+912382225611", label: { en: "24-hour emergency & ambulance", mr: "२४ तास आपत्कालीन व रुग्णवाहिका" } } as Phone,
  strokeHelpline: { display: "848284 3108", tel: "+918482843108", label: { en: "Stroke helpline", mr: "स्ट्रोक हेल्पलाइन" } } as Phone,
  mobile1: { display: "787 5555 840", tel: "+917875555840", label: { en: "WhatsApp & appointments", mr: "व्हॉट्सॲप व अपॉइंटमेंट" } } as Phone,
  mobile2: { display: "937 1178 367", tel: "+919371178367", label: { en: "Office", mr: "कार्यालय" } } as Phone,
  whatsapp: "917875555840", // international format, no "+"

  // ── Hours ────────────────────────────────────────────────────────────────
  emergency24x7: true,
  // TODO(hospital): confirm OPD days and timings. 11 AM – 4 PM, Mon–Sat is from a public directory (NOT confirmed).
  opdHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "11:00",
      closes: "16:00",
      label: { en: "OPD: Monday – Saturday, 11 AM – 4 PM", mr: "ओपीडी: सोमवार – शनिवार, सकाळी ११ ते दुपारी ४" },
    },
  ] as HoursRow[],
  opdClosedNote: { en: "Sunday: OPD closed (emergency open)", mr: "रविवार: ओपीडी बंद (आपत्कालीन सेवा सुरू)" } as Bi,

  // ── Accreditations ───────────────────────────────────────────────────────
  // TODO(hospital): set confirmed: true ONLY after seeing a valid certificate; add the number / validity.
  // While confirmed is false the badge is hidden everywhere (header, footer, About page, schema).
  accreditations: [
    { name: "NABH", label: { en: "NABH Pre-Accredited", mr: "NABH प्री-ॲक्रेडिटेड" }, confirmed: false },
    { name: "ISO 9001:2015", label: { en: "ISO 9001:2015 Certified", mr: "ISO 9001:2015 प्रमाणित" }, confirmed: false },
  ] as Accreditation[],

  // ── Maps & profiles ──────────────────────────────────────────────────────
  // TODO(hospital): paste the Google Business Profile share link (g.page / maps.app.goo.gl) here.
  googleProfileUrl: "",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ashwini+Accident+and+Neuro+Care+Center+Sadbhavana+Nagar+Ausa+Road+Latur",
  mapsEmbed:
    "https://www.google.com/maps?q=Ashwini+Accident+and+Neuro+Care+Center+Sadbhavana+Nagar+Ausa+Road+Latur&output=embed",
  justdial:
    "https://www.justdial.com/Latur/Ashwini-Accident-and-Neuro-Care-Center-Beside-Patil-Plaza-Opposite-Bank-Of-Baroda-Sadbhavana-Nagar-Ausa-Road/9999P2382-2382-180428145435-Z2J1_BZDET",
  // TODO(hospital): official social profile URLs. Empty values are hidden.
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },

  // ── Insurance ────────────────────────────────────────────────────────────
  // TODO(hospital): confirmed list of insurers / TPAs for cashless treatment. Empty = section hidden.
  insurers: [] as string[],

  // ── Legal ────────────────────────────────────────────────────────────────
  // TODO(hospital): name and e-mail of the person who handles privacy requests / grievances.
  privacyContact: {
    name: { en: "The Hospital Administrator", mr: "रुग्णालय प्रशासक" } as Bi,
    email: "",
  },
  legalUpdated: "2026-12-08",

  developer: { name: "CodeWinX IT Solution", url: "https://codewinxitsolution.com" },
};

/** Directions link: the Google Business Profile when set, otherwise a Maps search. */
export const directionsUrl = () => site.googleProfileUrl || site.mapsUrl;

export const confirmedAccreditations = () => site.accreditations.filter((a) => a.confirmed);

/** Official profiles for schema sameAs and the footer. */
export const sameAsLinks = () =>
  [site.googleProfileUrl, site.social.facebook, site.social.instagram, site.social.youtube, site.justdial].filter(Boolean);

export function waLink(text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.whatsapp}${q}`;
}

/** SMS fallback for phones without WhatsApp. */
export function smsLink(text?: string) {
  const q = text ? `?body=${encodeURIComponent(text)}` : "";
  return `sms:+${site.whatsapp}${q}`;
}
