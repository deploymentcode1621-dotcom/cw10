import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Glance } from "@/components/home/Glance";
import { CathLabSpotlight } from "@/components/home/CathLabSpotlight";
import { SymptomNavigator } from "@/components/home/SymptomNavigator";
import { StrokeSection } from "@/components/home/StrokeSection";
import { TechTabs } from "@/components/home/TechTabs";
import { CareJourney } from "@/components/home/CareJourney";
import { DoctorsPreview } from "@/components/home/DoctorsPreview";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";
import { JsonLd } from "@/lib/seo";
import { faqs } from "@/data/faqs";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })),
  };
  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero />
      <Marquee />
      <Glance />
      <CathLabSpotlight />
      <SymptomNavigator />
      <StrokeSection />
      <TechTabs />
      <CareJourney />
      <DoctorsPreview />
      <FaqSection />
      <CtaSection />
    </>
  );
}
