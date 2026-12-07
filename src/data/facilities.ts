import { bi, type Bi } from "./bi";
import type { IconKey } from "./services";

export interface Facility {
  icon: IconKey;
  title: Bi;
  note?: Bi;
}

/** All 18 items of "उपलब्ध सुविधा" from the brochure. */
export const facilities: Facility[] = [
  { icon: "ambulance", title: bi("Head injury treatment", "हेड इंजुरी उपचार") },
  { icon: "brain", title: bi("Stroke / paralysis treatment", "स्ट्रोक / पॅरालिसिस उपचार") },
  { icon: "bone", title: bi("Endoscopic spine surgery", "एन्डोस्कोपिक स्पाईन सर्जरी") },
  { icon: "stethoscope", title: bi("Endoscopic brain tumour surgery", "एन्डोस्कोपिक ब्रेन ट्यूमर सर्जरी") },
  { icon: "shield", title: bi("Immediate accident treatment", "ॲक्सिडेंटवरील तात्काळ उपचार") },
  { icon: "bed", title: bi("Air-conditioned ICU", "वातानुकुलीत अतिदक्षता विभाग") },
  { icon: "wind", title: bi("Central oxygen & suction", "सेंट्रल ऑक्सिजन व सक्शन") },
  { icon: "bed", title: bi("Special & deluxe A/C rooms", "स्पेशल व डिलक्स A/C रूम्स") },
  { icon: "monitor", title: bi("Central monitors", "सेंट्रल मॉनिटर्स") },
  { icon: "wind", title: bi("Up-to-date ventilators", "अद्ययावत व्हेंटीलेटर्स") },
  { icon: "scan", title: bi("1.5 T Siemens MRI (new)", "१.५ टी सिमेन्स एमआरआय (नवीन)") },
  { icon: "scan", title: bi("High-speed multislice CT scan", "हाय-स्पीड मल्टीस्लाईस सीटी स्कॅन") },
  { icon: "waves", title: bi("Sonography & 2D Echo", "सोनोग्राफी व 2D Echo") },
  { icon: "activity", title: bi("Cath Lab & DSA machine", "कॅथ लॅब व डीएसए मशिन") },
  { icon: "users", title: bi("Separate physiotherapy department", "स्वतंत्र फिजीओथेरपी विभाग") },
  { icon: "zap", title: bi("EEG & EMG", "ईईजी व ईएमजी") },
  { icon: "heart", title: bi("Counselling service", "समुपदेशन सेवा") },
  { icon: "ambulance", title: bi("24-hour ambulance", "२४ तास रुग्णवाहिका") },
];
