import type { Metadata } from "next";
import { SITE_URL, site, sameAsLinks, confirmedAccreditations } from "@/data/site";
import { hasMarathi, localizePath, type Lang } from "@/lib/i18n";
import type { Bi } from "@/data/bi";
import type { Doctor } from "@/data/doctors";
import { doctors, doctorPath } from "@/data/doctors";
import { getReview } from "@/data/review";

export const SITE_NAME = "Ashwini Accident & Neuro Care Center";

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Absolute URLs for this page in every language (used for canonical + hreflang). */
export function languageUrls(path: string) {
  const en = abs(path);
  if (!hasMarathi(path)) return { en, languages: { "en-IN": en, "x-default": en } as Record<string, string> };
  const mr = abs(localizePath(path, "mr"));
  return { en, mr, languages: { "en-IN": en, "mr-IN": mr, "x-default": en } as Record<string, string> };
}

/**
 * Page metadata. `path` is always the ENGLISH path ("/services/stroke-care");
 * the Marathi URL, canonical and hreflang tags are built from it.
 */
export function pageMeta(opts: { lang: Lang; title: Bi; description: Bi; path: string; image?: string; type?: "website" | "article"; noindex?: boolean }): Metadata {
  const { lang } = opts;
  const urls = languageUrls(opts.path);
  const url = lang === "mr" && "mr" in urls && urls.mr ? urls.mr : urls.en;
  const title = opts.title[lang];
  const description = opts.description[lang];
  const image = opts.image ?? "/images/hospital-building.jpg";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: urls.languages },
    openGraph: {
      type: opts.type ?? "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: lang === "mr" ? "mr_IN" : "en_IN",
      alternateLocale: [lang === "mr" ? "en_IN" : "mr_IN"],
      images: [{ url: image, width: 1100, height: 1100, alt: site.name[lang] }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/* ───────────────────────── Schema builders ───────────────────────── */

export const HOSPITAL_ID = `${SITE_URL}/#hospital`;

export function hospitalSchema(serviceNames: string[]) {
  const hours = [
    ...(site.emergency24x7
      ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }]
      : []),
  ];
  const accreditations = confirmedAccreditations();
  return {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization"],
    "@id": HOSPITAL_ID,
    name: site.name.en,
    alternateName: [site.name.mr, site.short.en],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.jpeg`,
    image: `${SITE_URL}/images/hospital-building.jpg`,
    telephone: site.landline.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressParts.street,
      addressLocality: site.addressParts.locality,
      addressRegion: site.addressParts.region,
      postalCode: site.addressParts.postalCode,
      addressCountry: site.addressParts.country,
    },
    ...(site.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
    hasMap: site.googleProfileUrl || site.mapsUrl,
    isAcceptingNewPatients: true,
    openingHoursSpecification: hours,
    // Outpatient department as its own department so its hours do not clash with the 24-hour emergency.
    department: [
      {
        "@type": "MedicalClinic",
        name: `${site.name.en} – OPD`,
        telephone: site.landline.tel,
        address: { "@type": "PostalAddress", streetAddress: site.addressParts.street, addressLocality: site.addressParts.locality, postalCode: site.addressParts.postalCode, addressRegion: site.addressParts.region, addressCountry: site.addressParts.country },
        openingHoursSpecification: site.opdHours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
      },
      {
        "@type": "EmergencyService",
        name: `${site.name.en} – 24-hour Emergency & Ambulance`,
        telephone: site.landline.tel,
        openingHours: "Mo-Su 00:00-23:59",
      },
    ],
    contactPoint: [
      { "@type": "ContactPoint", telephone: site.landline.tel, contactType: "emergency", areaServed: "IN", availableLanguage: ["English", "Marathi", "Hindi"], hoursAvailable: "Mo-Su 00:00-23:59" },
      { "@type": "ContactPoint", telephone: site.strokeHelpline.tel, contactType: "emergency", name: "Stroke helpline", areaServed: "IN", availableLanguage: ["English", "Marathi", "Hindi"] },
      { "@type": "ContactPoint", telephone: site.mobile1.tel, contactType: "reservations", name: "WhatsApp appointments", areaServed: "IN", availableLanguage: ["English", "Marathi", "Hindi"] },
      { "@type": "ContactPoint", telephone: site.mobile2.tel, contactType: "customer service", name: "Office", areaServed: "IN" },
    ],
    medicalSpecialty: ["Neurologic", "Emergency", "Radiography", "Surgical"],
    availableService: serviceNames.map((name) => ({ "@type": "MedicalProcedure", name })),
    employee: doctors.map((d) => ({ "@id": `${SITE_URL}${doctorPath(d)}#physician` })),
    ...(accreditations.length
      ? { hasCredential: accreditations.map((a) => ({ "@type": "EducationalOccupationalCredential", name: a.label.en, ...(a.certificateNo ? { identifier: a.certificateNo } : {}), ...(a.validUntil ? { validUntil: a.validUntil } : {}) })) }
      : {}),
    sameAs: sameAsLinks(),
  };
}

export function breadcrumbSchema(lang: Lang, items: { name: Bi; path: string }[]) {
  const all = [{ name: { en: "Home", mr: "मुख्यपृष्ठ" }, path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name[lang],
      item: abs(localizePath(it.path, lang)),
    })),
  };
}

export function physicianSchema(d: Doctor, lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}${doctorPath(d)}#physician`,
    name: d.name.en,
    alternateName: d.name.mr,
    url: abs(localizePath(doctorPath(d), lang)),
    ...(d.image ? { image: `${SITE_URL}${d.image}` } : {}),
    description: d.about[lang],
    medicalSpecialty: d.specialty,
    hasCredential: d.qualifications.map((q) => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: q.title })),
    ...(d.registration ? { identifier: { "@type": "PropertyValue", propertyID: "Maharashtra Medical Council registration", value: d.registration } } : {}),
    knowsLanguage: ["en", "mr", "hi"],
    worksFor: { "@id": HOSPITAL_ID },
    telephone: site.landline.tel,
    address: { "@type": "PostalAddress", streetAddress: site.addressParts.street, addressLocality: site.addressParts.locality, postalCode: site.addressParts.postalCode, addressRegion: site.addressParts.region, addressCountry: site.addressParts.country },
  };
}

/** MedicalWebPage with reviewedBy / lastReviewed added only when a real review exists in src/data/review.ts. */
export function medicalWebPageSchema(opts: { lang: Lang; path: string; name: string; description: string; reviewKey: string; about?: unknown }) {
  const review = getReview(opts.reviewKey);
  const reviewer = review ? doctors.find((d) => d.id === review.doctorId) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: opts.name,
    description: opts.description,
    url: abs(localizePath(opts.path, opts.lang)),
    inLanguage: opts.lang === "mr" ? "mr-IN" : "en-IN",
    ...(opts.about ? { about: opts.about } : {}),
    publisher: { "@id": HOSPITAL_ID },
    ...(review && reviewer ? { lastReviewed: review.date, reviewedBy: { "@id": `${SITE_URL}${doctorPath(reviewer)}#physician`, "@type": "Physician", name: reviewer.name.en } } : {}),
  };
}

export function faqSchema(lang: Lang, items: { q: Bi; a: Bi }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang === "mr" ? "mr-IN" : "en-IN",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
  };
}
