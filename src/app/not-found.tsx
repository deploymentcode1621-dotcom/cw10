import type { Metadata } from "next";
import { NotFoundView } from "@/components/pages/NotFoundView";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Ashwini Neuro Care, Latur" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
