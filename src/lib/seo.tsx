import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";

export const SITE_NAME = "Ashwini Accident & Neuro Care Center";

export const baseKeywords = [
  "Ashwini Accident and Neuro Care Center Latur",
  "neurosurgeon in Latur",
  "brain and spine hospital Latur",
  "stroke treatment Latur",
  "head injury treatment Latur",
  "accident hospital Latur",
  "MRI scan Latur",
  "CT scan Latur",
  "Cath Lab DSA Latur",
  "endoscopic spine surgery Latur",
  "endoscopic brain tumour surgery",
  "neuro ICU Latur",
  "cashless insurance hospital Latur",
  "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर लातूर",
  "लातूर न्यूरोसर्जन",
  "स्ट्रोक उपचार लातूर",
  "लकवा अर्धांगवायू उपचार लातूर",
  "मेंदू व मणक्याचे तज्ञ लातूर",
  "हेड इंजुरी उपचार लातूर",
  "अपघात रुग्णालय लातूर",
];

export function pageMeta(opts: { title: string; description: string; path: string; keywords?: string[]; image?: string }): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  const image = opts.image ?? "/images/hospital-building.jpg";
  return {
    title: opts.title,
    description: opts.description,
    keywords: [...(opts.keywords ?? []), ...baseKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: `${opts.title} | ${SITE_NAME}`,
      description: opts.description,
      locale: "en_IN",
      alternateLocale: ["mr_IN"],
      images: [{ url: image, width: 1100, height: 1100, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
