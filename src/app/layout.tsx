import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/layout/Shell";
import { JsonLd, SITE_NAME, hospitalSchema } from "@/lib/seo";
import { Analytics } from "@/components/layout/Analytics";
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

const verification: Metadata["verification"] = {
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Neuro Hospital in Latur | Ashwini Accident and Neuro Care Center",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "24-hour neuro and accident hospital in Latur: stroke care, head injury, endoscopic brain and spine surgery, 1.5 T MRI, CT, Cath Lab and ICU.",
  applicationName: SITE_NAME,
  authors: [{ name: site.developer.name, url: site.developer.url }],
  creator: site.developer.name,
  publisher: SITE_NAME,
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
  verification,
};

const orgSchema = hospitalSchema(services.map((s) => s.title.en));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${deva.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={orgSchema} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Shell>{children}</Shell>
        <Analytics />
      </body>
    </html>
  );
}
