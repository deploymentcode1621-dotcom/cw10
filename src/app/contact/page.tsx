import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact & Appointment – Ausa Road, Latur",
  description: "Call 02382-225611, stroke helpline 848284 3108, WhatsApp or request an appointment. Sadbhavana Nagar, Ausa Road, Latur 413512. संपर्क व अपॉइंटमेंट.",
  path: "/contact",
});

export default function Page() {
  return <ContactView />;
}
