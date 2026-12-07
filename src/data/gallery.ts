import { bi, type Bi } from "./bi";

export type GalleryCategory = "all" | "care" | "surgery" | "facility";

export interface GalleryItem {
  src: string;
  title: Bi;
  caption: Bi;
  category: Exclude<GalleryCategory, "all">;
  /** tall photos span two rows in the grid */
  tall?: boolean;
  wide?: boolean;
}

/** Real photos of the centre. Files live in /public/images/gallery/. */
export const gallery: GalleryItem[] = [
  {
    src: "/images/gallery/cath-lab.jpg",
    title: bi("Cath Lab & DSA", "कॅथ लॅब व डीएसए"),
    caption: bi("Philips Azurion 5M20 for brain and heart blood-vessel studies", "मेंदू व हृदयाच्या रक्तवाहिन्यांच्या तपासणीसाठी फिलिप्स अझुरियन ५एम२०"),
    category: "surgery",
    wide: true,
  },
  {
    src: "/images/gallery/reception.jpg",
    title: bi("Reception & OPD", "रिसेप्शन व ओपीडी"),
    caption: bi("Front desk for OPD and diagnostics", "ओपीडी व तपासण्यांसाठी स्वागत कक्ष"),
    category: "facility",
  },
  {
    src: "/images/gallery/icu-entrance.jpg",
    title: bi("ICU entrance", "आयसीयू प्रवेशद्वार"),
    caption: bi("Controlled entry to the intensive care unit", "अतिदक्षता विभागाचे नियंत्रित प्रवेशद्वार"),
    category: "care",
    tall: true,
  },
  {
    src: "/images/gallery/operation-theatre-1.jpg",
    title: bi("Modular operation theatre", "मॉड्युलर ऑपरेशन थिएटर"),
    caption: bi("Steel-panelled OT with ceiling pendants and anaesthesia workstation", "सीलिंग पेंडंट व ॲनेस्थेशिया वर्कस्टेशनसह मॉड्युलर ओटी"),
    category: "surgery",
  },
  {
    src: "/images/gallery/icu-1.jpg",
    title: bi("Air-conditioned ICU", "वातानुकुलीत आयसीयू"),
    caption: bi("Monitored beds with central oxygen and suction", "सेंट्रल ऑक्सिजन व सक्शनसह मॉनिटर असलेले बेड्स"),
    category: "care",
  },
  {
    src: "/images/gallery/operation-theatre-2.jpg",
    title: bi("Neuro & spine OT", "न्यूरो व स्पाईन ओटी"),
    caption: bi("Theatre equipped with C-arm imaging for brain and spine surgery", "मेंदू व मणक्याच्या शस्त्रक्रियेसाठी सी-आर्म इमेजिंगसह ओटी"),
    category: "surgery",
  },
  {
    src: "/images/gallery/why-i-am-doctor.jpg",
    title: bi("Why I am a doctor", "मी डॉक्टर का आहे"),
    caption: bi("The pledge that greets every visitor", "प्रत्येक भेट देणाऱ्याचे स्वागत करणारी शपथ"),
    category: "facility",
    tall: true,
  },
  {
    src: "/images/gallery/icu-2.jpg",
    title: bi("Intensive care ward", "अतिदक्षता वॉर्ड"),
    caption: bi("Round-the-clock nursing at every bed", "प्रत्येक बेडवर २४ तास नर्सिंग सेवा"),
    category: "care",
  },
  {
    src: "/images/gallery/icu-nursing-station.jpg",
    title: bi("ICU nursing station", "आयसीयू नर्सिंग स्टेशन"),
    caption: bi("Central monitoring and nursing desk", "सेंट्रल मॉनिटरिंग व नर्सिंग डेस्क"),
    category: "care",
  },
  {
    src: "/images/gallery/patient-room.jpg",
    title: bi("Patient room", "रुग्ण कक्ष"),
    caption: bi("Clean, calm rooms for recovery", "बरे होण्यासाठी स्वच्छ व शांत कक्ष"),
    category: "care",
  },
  {
    src: "/images/gallery/waiting-area.jpg",
    title: bi("Family waiting area", "नातेवाईकांसाठी प्रतीक्षा कक्ष"),
    caption: bi("Spacious seating for relatives", "नातेवाईकांसाठी प्रशस्त बैठक व्यवस्था"),
    category: "facility",
  },
  {
    src: "/images/gallery/consultation-room.jpg",
    title: bi("Consultation room", "तपासणी कक्ष"),
    caption: bi("Where the doctor meets patients and families", "जेथे डॉक्टर रुग्ण व नातेवाईकांना भेटतात"),
    category: "facility",
  },
  {
    src: "/images/gallery/doctor-cabin-door.jpg",
    title: bi("Doctor's cabin", "डॉक्टरांची केबिन"),
    caption: bi("Consulting chambers on the OPD floor", "ओपीडी मजल्यावरील तपासणी कक्ष"),
    category: "facility",
  },
];

export const galleryCategories: { k: GalleryCategory; label: Bi }[] = [
  { k: "all", label: bi("All", "सर्व") },
  { k: "care", label: bi("ICU & wards", "आयसीयू व वॉर्ड") },
  { k: "surgery", label: bi("OT & Cath Lab", "ओटी व कॅथ लॅब") },
  { k: "facility", label: bi("Hospital", "रुग्णालय") },
];
