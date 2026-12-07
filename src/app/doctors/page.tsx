import { DoctorsView } from "@/components/pages/DoctorsView";
import { JsonLd, pageMeta } from "@/lib/seo";
import { doctors } from "@/data/doctors";
import { SITE_URL } from "@/data/site";

export const metadata = pageMeta({
  title: "Doctors – Neurosurgeon & Radiologist in Latur",
  description: "Dr. Sudhir Chandrakant Fattepurkar (M.Ch. Neurosurgery) and Dr. (Mrs.) Geeta Sudhir Fattepurkar (Radiologist) at Ashwini Accident & Neuro Care Center, Latur. आमचे डॉक्टर.",
  path: "/doctors",
  keywords: ["Dr Sudhir Fattepurkar", "Dr Geeta Fattepurkar", "डॉ. सुधीर फत्तेपूरकर", "डॉ. गीता फत्तेपूरकर"],
});

export default function Page() {
  const schema = doctors.map((d) => ({
    "@context": "https://schema.org",
    "@type": "Physician",
    name: d.name.en,
    alternateName: d.name.mr,
    description: d.about.en,
    medicalSpecialty: d.role.en,
    worksFor: { "@id": `${SITE_URL}/#hospital` },
  }));
  return (
    <>
      <JsonLd data={schema} />
      <DoctorsView />
    </>
  );
}
