import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServiceView } from "@/components/pages/ServiceView";
import { getService, services } from "@/data/services";
import { JsonLd, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.title.en} in Latur`,
    description: `${s.short.en} ${s.title.mr} – अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर.`,
    path: `/services/${s.slug}`,
    keywords: [`${s.title.en} Latur`, `${s.title.mr} लातूर`],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: s.title.en,
    description: s.long.en,
    url: `${SITE_URL}/services/${s.slug}`,
    inLanguage: ["en", "mr"],
    publisher: { "@id": `${SITE_URL}/#hospital` },
  };
  return (
    <>
      <JsonLd data={schema} />
      <ServiceView service={s} />
    </>
  );
}
