import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GuideView } from "@/components/pages/GuideView";
import { getGuide, guides } from "@/data/guides";
import { JsonLd, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({
    title: `${g.title.en} – Symptoms & First Aid`,
    description: `${g.intro.en} ${g.tagline.en} | ${g.title.mr}`,
    path: `/health-guide/${g.slug}`,
    keywords: [g.title.en, g.title.mr, `${g.nav.en} treatment Latur`, `${g.nav.mr} उपचार लातूर`],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: g.title.en,
    description: g.intro.en,
    url: `${SITE_URL}/health-guide/${g.slug}`,
    inLanguage: ["en", "mr"],
    about: { "@type": "MedicalCondition", name: g.title.en },
    publisher: { "@id": `${SITE_URL}/#hospital` },
  };
  return (
    <>
      <JsonLd data={schema} />
      <GuideView guide={g} />
    </>
  );
}
