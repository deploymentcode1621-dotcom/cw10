import Link from "next/link";
import { LegalView, GrievanceContact } from "@/components/pages/LegalView";
import { JsonLd, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { pageSeo } from "@/data/seo";
import { site } from "@/data/site";

// Have the hospital's legal adviser review before launch.
export const metadata = pageMeta({ lang: "en", path: "/terms", ...pageSeo["/terms"] });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", [{ name: { en: "Terms of Use", mr: "वापराच्या अटी" }, path: "/terms" }])} />
      <LegalView title="Terms of Use">
        <p>
          These terms apply to your use of the {site.name.en} website. By using the website you agree to them.
        </p>

        <h2>1. In an emergency, call</h2>
        <p>
          Do not use the website form, WhatsApp or e-mail in an emergency. Call <a href={`tel:${site.landline.tel}`}>{site.landline.display}</a> (24-hour
          emergency and ambulance) or the stroke helpline <a href={`tel:${site.strokeHelpline.tel}`}>{site.strokeHelpline.display}</a>.
        </p>

        <h2>2. Medical information is general</h2>
        <p>
          Health guides and service pages give general information for patients and families. They are not a diagnosis or a substitute for an
          examination by a doctor. Decisions about treatment are made by the treating doctor after seeing the patient.
        </p>

        <h2>3. Appointment requests</h2>
        <p>
          Sending a request does not confirm an appointment. The hospital will contact you to confirm a time. Timings, doctors&rsquo; availability and
          services can change; please call to confirm before travelling.
        </p>

        <h2>4. Accuracy</h2>
        <p>
          We try to keep information on this website accurate and up to date, but it may sometimes be incomplete or out of date. Charges, insurance
          coverage and cashless approval depend on your insurer and policy.
        </p>

        <h2>5. Links to other websites</h2>
        <p>Links to Google Maps, WhatsApp and other sites are provided for convenience. We are not responsible for their content or policies.</p>

        <h2>6. Content</h2>
        <p>Text, photos and logos on this website belong to the hospital or are used with permission, and may not be copied for commercial use without consent.</p>

        <h2>7. Privacy</h2>
        <p>
          How we handle personal data is explained in the <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <h2>8. Governing law</h2>
        <p>These terms are governed by the laws of India. Courts at Latur, Maharashtra, will have jurisdiction.</p>

        <h2>9. Contact</h2>
        <GrievanceContact />
      </LegalView>
    </>
  );
}
