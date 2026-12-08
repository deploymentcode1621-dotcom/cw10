import Link from "next/link";
import { LegalView, GrievanceContact } from "@/components/pages/LegalView";
import { JsonLd, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { pageSeo } from "@/data/seo";
import { site } from "@/data/site";

// NOTE: written to follow India's Digital Personal Data Protection Act, 2023 in plain language.
// Have the hospital's legal adviser review it before launch (see HOSPITAL-INPUT-NEEDED.md).
export const metadata = pageMeta({ lang: "en", path: "/privacy-policy", ...pageSeo["/privacy-policy"] });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("en", [{ name: { en: "Privacy Policy", mr: "गोपनीयता धोरण" }, path: "/privacy-policy" }])} />
      <LegalView title="Privacy Policy">
        <p>
          This policy explains how {site.name.en} (&ldquo;the hospital&rdquo;, &ldquo;we&rdquo;), {site.address.en}, handles personal data shared
          through this website. It is written in line with India&rsquo;s Digital Personal Data Protection Act, 2023 (DPDP Act).
        </p>

        <h2>1. What we collect</h2>
        <ul>
          <li><b>Appointment requests:</b> patient name, phone number, the concern selected, a preferred date and any message you type.</li>
          <li><b>Calls and messages:</b> when you call us or message us on WhatsApp or SMS, your number and what you tell us.</li>
          <li><b>Website usage:</b> if analytics is switched on, anonymous information such as pages visited and buttons clicked (for example &ldquo;call&rdquo; or &ldquo;WhatsApp&rdquo;). We do not send your name, phone number or health details to analytics.</li>
        </ul>

        <h2>2. How the appointment form works</h2>
        <p>
          The form does not store your details on this website. When you press &ldquo;Send on WhatsApp&rdquo;, your request opens in WhatsApp (or SMS, if you
          choose) on your own device, and is sent only when you press send there. WhatsApp is run by Meta and has its own privacy policy.
        </p>

        <h2>3. Why we use it</h2>
        <ul>
          <li>To contact you about the appointment or enquiry you asked for.</li>
          <li>To provide emergency and medical care, and to keep the medical records the law requires.</li>
          <li>To understand, in total and without names, how the website is used so we can improve it.</li>
        </ul>
        <p>We do not sell your personal data and do not use it for advertising.</p>

        <h2>4. Your consent</h2>
        <p>
          By ticking the consent box and sending a request, you agree to us using your details for the purposes above. You can withdraw consent at any
          time by contacting us (section 8). Withdrawing consent does not affect care already given or records we must keep by law.
        </p>

        <h2>5. Health information</h2>
        <p>
          Please share only what is needed to book an appointment. Do not send detailed medical reports through the form; bring them to your visit.
          Medical records created during treatment are kept confidential and handled under the rules that apply to hospitals in India.
        </p>

        <h2>6. Who we share it with</h2>
        <ul>
          <li>Doctors and staff of the hospital who need it to care for you.</li>
          <li>Your insurer or TPA, only for cashless or reimbursement claims you ask us to process.</li>
          <li>Government authorities, only where the law requires it.</li>
          <li>Service providers that run this website, messaging and analytics, only as needed to provide those services.</li>
        </ul>

        <h2>7. How long we keep it</h2>
        <p>
          Appointment messages are kept only as long as needed to arrange your visit, unless they become part of your medical record. Medical records are
          kept for the period required by law and medical regulations.
        </p>

        <h2>8. Your rights and how to contact us</h2>
        <p>
          Under the DPDP Act you can ask to see a summary of your personal data, correct or update it, have it erased where the law allows, nominate
          another person to act for you, and raise a grievance. Contact:
        </p>
        <GrievanceContact />
        <p>
          If you are not satisfied with our response, you may approach the Data Protection Board of India.
        </p>

        <h2>9. Changes</h2>
        <p>We may update this policy. The date at the top shows the latest version.</p>

        <p>
          See also our <Link href="/terms">Terms of Use</Link>.
        </p>
      </LegalView>
    </>
  );
}
