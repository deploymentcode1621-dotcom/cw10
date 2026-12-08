"use client";

import Link from "@/components/ui/LocalLink";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Profile } from "@/components/pages/DoctorsView";
import { CtaSection } from "@/components/home/CtaSection";
import { useLang } from "@/context/LanguageContext";
import { doctorPath, doctors, type Doctor } from "@/data/doctors";
import { getService } from "@/data/services";

/** One page per doctor: /doctors/<slug> */
export function DoctorProfileView({ doctor: d }: { doctor: Doctor }) {
  const { t, b } = useLang();
  const index = doctors.findIndex((x) => x.id === d.id);
  const services = d.services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const others = doctors.filter((x) => x.id !== d.id);
  return (
    <>
      <PageHero
        eyebrow={b(d.role)}
        title={t(`${d.name.en} – ${d.role.en} in Latur`, `${d.name.mr} – ${d.role.mr}, लातूर`)}
        crumbs={[{ label: t("Doctors", "डॉक्टर"), href: "/doctors" }, { label: b(d.name) }]}
        titleAs="p"
      />
      <Profile d={d} index={Math.max(index, 0)} asPage />

      {services.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <h2 className="font-display text-3xl font-semibold text-ink-900">{t("Services", "सेवा")}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card group flex h-full flex-col p-5">
                  <span className="font-semibold text-ink-900">{b(s.title)}</span>
                  <span className="mt-2 flex-1 text-sm text-ink-700/80">{b(s.short)}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sage-700">{t("Learn more", "अधिक माहिती")} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
            {others.length > 0 && (
              <p className="mt-8 text-sm text-ink-700">
                {t("Also at the centre:", "केंद्रातील इतर डॉक्टर:")}{" "}
                {others.map((o, i) => (
                  <span key={o.id}>{i > 0 && ", "}<Link href={doctorPath(o)} className="font-semibold text-sage-700 hover:underline">{b(o.name)}</Link> ({b(o.role)})</span>
                ))}
              </p>
            )}
          </div>
        </section>
      )}
      <CtaSection />
    </>
  );
}
