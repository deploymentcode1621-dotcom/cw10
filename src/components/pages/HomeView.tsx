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

export function HomeView() {
  return (
    <>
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
