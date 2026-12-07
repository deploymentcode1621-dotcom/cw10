import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/layout/Shell";
import { JsonLd, SITE_NAME, baseKeywords } from "@/lib/seo";
import { SITE_URL, site } from "@/data/site";
import { services } from "@/data/services";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], variable: "--font-deva", display: "swap", weight: ["400", "500", "600", "700"] });

export const viewport: Viewport = {
  themeColor: "#287c73",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ashwini Accident & Neuro Care Center, Latur | Brain, Spine, Stroke & Trauma Hospital",
    template: `%s | ${SITE_NAME}, Latur`,
  },
  description:
    "Neuro and trauma hospital in Latur: stroke care centre, head injury and accident treatment, endoscopic brain & spine surgery, Cath Lab & DSA, 1.5 T MRI, CT scan, ICU and 24-hour ambulance. अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर.",
  keywords: baseKeywords,
  applicationName: SITE_NAME,
  authors: [{ name: "CodeWinX IT Solution", url: "https://codewinxitsolution.com" }],
  creator: "CodeWinX IT Solution",
  publisher: SITE_NAME,
  alternates: { canonical: SITE_URL },
  icons: { icon: "/images/logo.jpeg", apple: "/images/logo.jpeg" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    alternateLocale: ["mr_IN"],
    url: SITE_URL,
    images: [{ url: "/images/hospital-building.jpg", width: 1100, height: 1100, alt: SITE_NAME }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": `${SITE_URL}/#hospital`,
  name: site.name.en,
  alternateName: site.name.mr,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.jpeg`,
  image: `${SITE_URL}/images/hospital-building.jpg`,
  telephone: site.landline.tel,
  contactPoint: [
    { "@type": "ContactPoint", telephone: site.landline.tel, contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Marathi", "Hindi"] },
    { "@type": "ContactPoint", telephone: site.strokeHelpline.tel, contactType: "emergency", areaServed: "IN", availableLanguage: ["English", "Marathi", "Hindi"] },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sadbhavana Nagar, Ausa Road",
    addressLocality: "Latur",
    addressRegion: "Maharashtra",
    postalCode: "413512",
    addressCountry: "IN",
  },
  medicalSpecialty: ["Neurosurgery", "Neurology", "Radiology", "Emergency"],
  availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.title.en })),
  sameAs: [site.justdial],
  hasMap: site.mapsUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${deva.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={orgSchema} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
