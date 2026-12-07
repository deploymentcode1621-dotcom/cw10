import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services – Stroke Care, Head Injury, Endoscopic Spine & Brain Surgery, Cath Lab, MRI, CT, ICU",
  description: "Stroke care centre, head injury & accident treatment, endoscopic spine and brain tumour surgery, Cath Lab & DSA, 1.5 T MRI, CT, ICU, EEG, EMG and physiotherapy in Latur. आमच्या सेवा.",
  path: "/services",
});

export default function Page() {
  return <ServicesIndex />;
}
