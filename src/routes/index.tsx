/**
 * Server-side page builders shared by the English routes (src/app/...) and the Marathi routes (src/app/mr/...).
 * Each route file is a few lines that call these with lang = "en" or "mr".
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { AboutView } from "@/components/pages/AboutView";
import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { ServiceView } from "@/components/pages/ServiceView";
import { GuideIndex } from "@/components/pages/GuideIndex";
import { GuideView } from "@/components/pages/GuideView";
import { DoctorsView } from "@/components/pages/DoctorsView";
import { DoctorProfileView } from "@/components/pages/DoctorProfileView";
import { FacilitiesView } from "@/components/pages/FacilitiesView";
import { GalleryView } from "@/components/pages/GalleryView";
import { ContactView } from "@/components/pages/ContactView";
import { JsonLd, breadcrumbSchema, faqSchema, medicalWebPageSchema, pageMeta, physicianSchema } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";
import { pageSeo, serviceSeo, guideSeo } from "@/data/seo";
import { faqs } from "@/data/faqs";
import { getService, services } from "@/data/services";
import { getServiceDetail } from "@/data/serviceDetails";
import { getGuide, guides } from "@/data/guides";
import { doctorPath, doctors, getDoctor } from "@/data/doctors";
import { bi } from "@/data/bi";

const crumb = {
  services: { name: bi("Services", "सेवा"), path: "/services" },
  guide: { name: bi("Health Guide", "आरोग्य मार्गदर्शन"), path: "/health-guide" },
  doctors: { name: bi("Doctors", "डॉक्टर"), path: "/doctors" },
};

export const staticMeta = (path: keyof typeof pageSeo & string, lang: Lang): Metadata => pageMeta({ lang, path, ...pageSeo[path] });

/* ── Home ── */
export function HomeRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={faqSchema(lang, faqs)} />
      <HomeView />
    </>
  );
}

/* ── Simple pages with a breadcrumb ── */
const simple = {
  "/about": { name: bi("About", "आमच्याबद्दल"), View: AboutView },
  "/services": { name: bi("Services", "सेवा"), View: ServicesIndex },
  "/health-guide": { name: bi("Health Guide", "आरोग्य मार्गदर्शन"), View: GuideIndex },
  "/facilities": { name: bi("Facilities", "सुविधा"), View: FacilitiesView },
  "/gallery": { name: bi("Gallery", "गॅलरी"), View: GalleryView },
  "/contact": { name: bi("Contact", "संपर्क"), View: ContactView },
} as const;

export function SimpleRoute({ path, lang }: { path: keyof typeof simple; lang: Lang }) {
  const { name, View } = simple[path];
  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [{ name, path }])} />
      <View />
    </>
  );
}

/* ── Services ── */
export const serviceParams = () => services.map((s) => ({ slug: s.slug }));

export function serviceMeta(slug: string, lang: Lang): Metadata {
  const s = getService(slug);
  const seo = serviceSeo[slug];
  if (!s || !seo) return {};
  return pageMeta({ lang, path: `/services/${s.slug}`, ...seo });
}

export function ServiceRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const s = getService(slug);
  if (!s) notFound();
  const detail = getServiceDetail(s.slug);
  const path = `/services/${s.slug}`;
  return (
    <>
      <JsonLd
        data={[
          medicalWebPageSchema({ lang, path, name: s.title[lang], description: s.long[lang], reviewKey: s.slug, about: { "@type": "MedicalProcedure", name: s.title.en } }),
          breadcrumbSchema(lang, [crumb.services, { name: s.title, path }]),
          ...(detail?.faqs.length ? [faqSchema(lang, detail.faqs)] : []),
        ]}
      />
      <ServiceView service={s} />
    </>
  );
}

/* ── Health guides ── */
export const guideParams = () => guides.map((g) => ({ slug: g.slug }));

export function guideMeta(slug: string, lang: Lang): Metadata {
  const g = getGuide(slug);
  const seo = guideSeo[slug];
  if (!g || !seo) return {};
  return pageMeta({ lang, path: `/health-guide/${g.slug}`, type: "article", ...seo });
}

export function GuideRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/health-guide/${g.slug}`;
  return (
    <>
      <JsonLd
        data={[
          medicalWebPageSchema({ lang, path, name: g.title[lang], description: g.intro[lang], reviewKey: `guide:${g.slug}`, about: { "@type": "MedicalCondition", name: g.title.en } }),
          breadcrumbSchema(lang, [crumb.guide, { name: g.nav, path }]),
        ]}
      />
      <GuideView guide={g} />
    </>
  );
}

/* ── Doctors ── */
export function DoctorsRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(lang, [crumb.doctors]), ...doctors.map((d) => physicianSchema(d, lang))]} />
      <DoctorsView />
    </>
  );
}

export const doctorParams = () => doctors.map((d) => ({ slug: d.slug }));

export function doctorMeta(slug: string, lang: Lang): Metadata {
  const d = getDoctor(slug);
  if (!d) return {};
  const short = d.name.en.replace(/^Dr\. (\(Mrs\.\) )?/, "Dr. ").replace(/ (Chandrakant|Sudhir) (?=Fattepurkar)/, " ");
  const shortMr = d.name.mr.replace(/ (चंद्रकांत|सुधीर) (?=फत्तेपूरकर)/, " ");
  return pageMeta({
    lang,
    path: doctorPath(d),
    type: "website",
    image: d.image,
    title: bi(`${short}, ${d.specialty === "Neurosurgery" ? "Neurosurgeon" : "Radiologist"} in Latur`, `${shortMr}, ${d.role.mr}, लातूर`),
    description: bi(
      `${d.name.en} (${d.degrees}), ${d.role.en} at Ashwini Accident & Neuro Care Center, Latur. Qualifications, treatments and appointments.`.slice(0, 160),
      `${d.name.mr} (${d.degrees}), ${d.role.mr}, अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर. पात्रता, उपचार व अपॉइंटमेंट.`
    ),
  });
}

export function DoctorRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const d = getDoctor(slug);
  if (!d) notFound();
  return (
    <>
      <JsonLd data={[physicianSchema(d, lang), breadcrumbSchema(lang, [crumb.doctors, { name: d.name, path: doctorPath(d) }])]} />
      <DoctorProfileView doctor={d} />
    </>
  );
}
