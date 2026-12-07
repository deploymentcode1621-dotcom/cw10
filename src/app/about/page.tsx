import { AboutView } from "@/components/pages/AboutView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us – Neuro & Trauma Hospital in Latur",
  description: "About Ashwini Accident & Neuro Care Center, Sadbhavana Nagar, Ausa Road, Latur – NABH pre-accredited, ISO 9001:2015 certified brain, spine and accident care. आमच्याबद्दल.",
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
