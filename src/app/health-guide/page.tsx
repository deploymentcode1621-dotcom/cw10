import { GuideIndex } from "@/components/pages/GuideIndex";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Health Guide – Stroke, Head Injury, Spine, Epilepsy, Brain Tumour",
  description: "Symptoms, causes and first-aid steps for stroke, head injury & trauma, spine problems, epilepsy, brain tumour and nerve disorders. आरोग्य मार्गदर्शन – स्ट्रोक, हेड इंजुरी, मणका, एपिलेप्सी.",
  path: "/health-guide",
  keywords: ["stroke symptoms BE-FAST", "what to do in stroke", "head injury first aid", "आरोग्य मार्गदर्शन"],
});

export default function Page() {
  return <GuideIndex />;
}
