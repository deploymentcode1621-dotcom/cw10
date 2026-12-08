import { bi, type Bi } from "./bi";

export interface Doctor {
  id: string;
  /** URL slug: /doctors/<slug> */
  slug: string;
  /** schema.org medicalSpecialty value */
  specialty: string;
  name: Bi;
  degrees: string;
  role: Bi;
  /**
   * Photo path inside /public. If the file is missing the card shows the initials instead.
   * Best: a portrait (vertical) JPG, at least 900 × 1100 px, face in the upper half.
   */
  image?: string;
  /** CSS object-position for the photo crop, e.g. "60% 30%" */
  imagePosition?: string;
  initials: string;
  about: Bi;
  focus: Bi[];
  /** one-line motto shown as a quote */
  quote: Bi;
  /** qualifications, one per line */
  qualifications: { title: string; detail: Bi }[];
  /** what patients come to this doctor for */
  treats: Bi[];
  /** short highlight chips */
  highlights: Bi[];
  /**
   * Maharashtra Medical Council registration number. Shown and added to schema ONLY when filled in,
   * and only with the doctor's consent. TODO(hospital)
   */
  registration?: string;
  /** OPD days / timings for this doctor. Shown only when filled in. TODO(hospital) */
  opd?: Bi;
  /** services this doctor leads (service slugs) for internal links */
  services: string[];
}

export const doctorPath = (d: Pick<Doctor, "slug">) => `/doctors/${d.slug}`;
export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);

/** Names, degrees and roles are from the hospital brochure cover. Please have the hospital confirm before launch. */
export const doctors: Doctor[] = [
  {
    id: "dr-sudhir",
    slug: "dr-sudhir-fattepurkar",
    specialty: "Neurosurgery",
    services: ["stroke-care", "head-injury-trauma", "brain-tumour-surgery", "spine-surgery"],
    // registration: "",   // TODO(hospital): MMC registration no. (with consent)
    // opd: bi("Mon – Sat, 11 AM – 4 PM", "सोम – शनि, सकाळी ११ ते दुपारी ४"),   // TODO(hospital)
    name: bi("Dr. Sudhir Chandrakant Fattepurkar", "डॉ. सुधीर चंद्रकांत फत्तेपूरकर"),
    degrees: "M.B.B.S., M.S., M.Ch. (Neurosurgery) Mumbai",
    role: bi("Brain & Spine Specialist (Neurosurgeon)", "मेंदू व मणक्याचे तज्ञ (न्यूरोसर्जन)"),
    image: "/images/dr-sudhir.jpg",
    imagePosition: "62% 30%",
    initials: "SF",
    about: bi(
      "Neurosurgeon at Ashwini Accident & Neuro Care Center, treating conditions of the brain and spine including head injury, stroke-related bleeding, brain tumours and spinal disorders.",
      "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर येथील न्यूरोसर्जन; हेड इंजुरी, स्ट्रोकमधील रक्तस्राव, ब्रेन ट्यूमर व मणक्याच्या आजारांसह मेंदू व मणक्याच्या विकारांवर उपचार करतात."
    ),
    focus: [
      bi("Head injury", "हेड इंजुरी"),
      bi("Brain tumour", "ब्रेन ट्यूमर"),
      bi("Spine surgery", "स्पाईन सर्जरी"),
      bi("Stroke", "स्ट्रोक"),
    ],
    quote: bi(
      "In head injury and stroke, the first hour decides the rest of the patient's life. Our whole centre is built around not losing it.",
      "हेड इंजुरी व स्ट्रोकमध्ये पहिला तास रुग्णाचे पुढचे आयुष्य ठरवतो. तो तास वाया जाऊ नये, यासाठीच आमचे संपूर्ण केंद्र उभारले आहे."
    ),
    qualifications: [
      { title: "M.Ch. (Neurosurgery)", detail: bi("Super-speciality degree in brain & spine surgery, Mumbai", "मेंदू व मणक्याच्या शस्त्रक्रियेतील सुपर-स्पेशालिटी पदवी, मुंबई") },
      { title: "M.S.", detail: bi("Master of Surgery", "मास्टर ऑफ सर्जरी") },
      { title: "M.B.B.S.", detail: bi("Bachelor of Medicine & Surgery", "बॅचलर ऑफ मेडिसिन अँड सर्जरी") },
    ],
    treats: [
      bi("Head injury and brain haemorrhage after accidents", "अपघातानंतरची हेड इंजुरी व मेंदूतील रक्तस्राव"),
      bi("Stroke / paralysis — bleeding and clot-related", "स्ट्रोक / लकवा — रक्तस्राव व गुठळीमुळे होणारा"),
      bi("Brain tumours, including endoscopic surgery", "ब्रेन ट्यूमर, एन्डोस्कोपिक शस्त्रक्रियेसह"),
      bi("Disc prolapse, spinal injury, spinal TB and spine tumours", "डिस्क प्रोलॅप्स, मणक्याची इजा, मणक्याचा क्षयरोग व ट्यूमर"),
      bi("Fits (epilepsy), severe headache and nerve disorders", "फिट्स (एपिलेप्सी), तीव्र डोकेदुखी व नसांचे आजार"),
    ],
    highlights: [
      bi("Leads the Stroke Care Center", "स्ट्रोक केअर सेंटरचे नेतृत्व"),
      bi("Endoscopic brain & spine surgery", "एन्डोस्कोपिक ब्रेन व स्पाईन सर्जरी"),
      bi("24-hour accident & trauma care", "२४ तास अपघात व ट्रॉमा उपचार"),
    ],
  },
  {
    id: "dr-geeta",
    slug: "dr-geeta-fattepurkar",
    specialty: "Radiology",
    services: ["mri-ct-imaging", "diagnostics-rehab"],
    // registration: "",   // TODO(hospital): MMC registration no. (with consent)
    name: bi("Dr. (Mrs.) Geeta Sudhir Fattepurkar", "डॉ. सौ. गीता सुधीर फत्तेपूरकर"),
    degrees: "M.B.B.S., D.G.O., D.M.R.E.",
    role: bi("Radiologist", "रेडिओलॉजिस्ट"),
    // Photo: put it at public/images/dr-geeta.jpg, then remove the "//" at the start of the next line.
    // image: "/images/dr-geeta.jpg",
    imagePosition: "50% 25%",
    initials: "GF",
    about: bi(
      "Radiologist at the centre, reporting MRI, CT, sonography and 2D Echo studies that guide the treating team's decisions.",
      "केंद्रातील रेडिओलॉजिस्ट; एमआरआय, सीटी, सोनोग्राफी व 2D Echo तपासण्यांचे अहवाल देतात, जे उपचार करणाऱ्या टीमला निर्णय घेण्यास मदत करतात."
    ),
    focus: [
      bi("MRI", "एमआरआय"),
      bi("CT scan", "सीटी स्कॅन"),
      bi("Sonography", "सोनोग्राफी"),
      bi("2D Echo", "2D Echo"),
    ],
    quote: bi(
      "A clear, accurate report is where the right treatment begins.",
      "योग्य उपचारांची सुरुवात स्पष्ट व अचूक अहवालापासून होते."
    ),
    qualifications: [
      { title: "D.M.R.E.", detail: bi("Diploma in Medical Radiology & Electrology", "डिप्लोमा इन मेडिकल रेडिओलॉजी अँड इलेक्ट्रोलॉजी") },
      { title: "D.G.O.", detail: bi("Diploma in Gynaecology & Obstetrics", "डिप्लोमा इन गायनॅकॉलॉजी अँड ऑब्स्टेट्रिक्स") },
      { title: "M.B.B.S.", detail: bi("Bachelor of Medicine & Surgery", "बॅचलर ऑफ मेडिसिन अँड सर्जरी") },
    ],
    treats: [
      bi("1.5 T MRI — brain, spine, joints, spectroscopy, fMRI, tractography", "१.५ टी एमआरआय — मेंदू, मणका, सांधे, स्पेक्ट्रोस्कोपी, एफएमआरआय, ट्रॅक्टोग्राफी"),
      bi("High-speed CT — head injury, fractures, 3D-CT, HRCT chest", "हाय-स्पीड सीटी — हेड इंजुरी, फ्रॅक्चर, ३डी-सीटी, एचआरसीटी छाती"),
      bi("Sonography and 2D Echo", "सोनोग्राफी व 2D Echo"),
      bi("Early stroke detection on MRI", "एमआरआयवर स्ट्रोकचे लवकर निदान"),
    ],
    highlights: [
      bi("Heads imaging at the centre", "केंद्रातील इमेजिंग विभाग प्रमुख"),
      bi("Siemens 1.5 T MRI & multislice CT", "सिमेन्स १.५ टी एमआरआय व मल्टीस्लाईस सीटी"),
      bi("Fast reports for emergencies", "आपत्कालीन रुग्णांसाठी जलद अहवाल"),
    ],
  },
];
