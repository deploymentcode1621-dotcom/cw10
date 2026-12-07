import { FacilitiesView } from "@/components/pages/FacilitiesView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Facilities – ICU, 1.5 T MRI, CT, Cath Lab, EEG, EMG, Physiotherapy",
  description: "Air-conditioned ICU, 1.5 T Siemens MRI, multislice CT, Cath Lab & DSA, sonography, 2D Echo, EEG, EMG, physiotherapy, counselling and 24-hour ambulance in Latur. उपलब्ध सुविधा.",
  path: "/facilities",
});

export default function Page() {
  return <FacilitiesView />;
}
