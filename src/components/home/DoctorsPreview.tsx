"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { doctors } from "@/data/doctors";

export function DoctorsPreview() {
  const { t } = useLang();
  return (
    <section className="section-y bg-gradient-to-b from-white to-sage-50">
      <div className="container-x">
        <SectionHeading eyebrow={t("Our doctors", "आमचे डॉक्टर")} title={t("Meet the team behind your care", "आपल्या उपचारामागील टीमला भेटा")} subtitle={t("A neurosurgeon and a radiologist working together from scan to treatment.", "स्कॅनपासून उपचारांपर्यंत एकत्र काम करणारे न्यूरोसर्जन व रेडिओलॉजिस्ट.")} />
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {doctors.map((d, i) => <DoctorCard key={d.id} d={d} index={i} />)}
        </div>
        <div className="mt-10 text-center">
          <Link href="/doctors" className="btn-ghost">{t("View doctor profiles", "डॉक्टरांची माहिती पाहा")} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
