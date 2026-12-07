import { GalleryView } from "@/components/pages/GalleryView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery – Cath Lab, Operation Theatre, ICU & Rooms",
  description: "Photos of Ashwini Accident & Neuro Care Center, Latur: Philips Azurion Cath Lab, modular operation theatres, air-conditioned ICU, patient rooms, reception and waiting area. फोटो गॅलरी.",
  path: "/gallery",
});

export default function Page() {
  return <GalleryView />;
}
