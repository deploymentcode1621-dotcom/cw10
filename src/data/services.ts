import { bi, type Bi } from "./bi";

export type IconKey =
  | "brain" | "ambulance" | "bone" | "scan" | "heart" | "activity" | "zap" | "stethoscope"
  | "bed" | "wind" | "monitor" | "waves" | "users" | "shield" | "baby";

export interface Service {
  slug: string;
  icon: IconKey;
  title: Bi;
  short: Bi;
  long: Bi;
  points: Bi[];
  /** optional link to the related health guide */
  guide?: string;
}

/** Every service below is taken from the hospital brochure ("उपलब्ध सुविधा"). */
export const services: Service[] = [
  {
    slug: "stroke-care",
    icon: "brain",
    title: bi("Stroke / Paralysis Care", "स्ट्रोक / पॅरालिसिस उपचार"),
    short: bi("Specialised stroke care centre for brain attack, paralysis and loss of speech or balance.", "मेंदूचा झटका, लकवा, अर्धांगवायू यावर उपचार करणारे विशेष स्ट्रोक केअर सेंटर."),
    long: bi(
      "A stroke happens when the blood supply to a part of the brain is cut off by a clot or a bleed. It is an emergency, and treatment works best when it starts early. Ashwini Neuro Care runs a specialised stroke care centre with round-the-clock ambulance support, a high-speed CT scanner, a 1.5 T MRI and a dedicated stroke helpline.",
      "मेंदूच्या एखाद्या भागाचा रक्तपुरवठा रक्तवाहिनीतील गुठळीमुळे किंवा रक्तस्रावामुळे खंडित झाल्यास मेंदूचा झटका (स्ट्रोक) येतो. ही एक आपत्कालीन स्थिती आहे आणि उपचार लवकर सुरू केल्यास अधिक फायदा होतो. अश्विनी न्यूरो केअर येथे २४ तास रुग्णवाहिका, हाय-स्पीड सीटी स्कॅन, १.५ टी एमआरआय आणि स्ट्रोक हेल्पलाइनसह विशेष स्ट्रोक केअर सेंटर उपलब्ध आहे."
    ),
    points: [
      bi("Stroke helpline: 848284 3108", "स्ट्रोक हेल्पलाइन: ८४८२८४ ३१०८"),
      bi("Rapid brain imaging with CT and MRI", "सीटी आणि एमआरआयद्वारे मेंदूची तातडीची तपासणी"),
      bi("Treatment of paralysis, brain attack and brain haemorrhage", "पक्षाघात, ब्रेन अटॅक व मेंदूतील रक्तस्रावावर उपचार"),
      bi("Cath Lab & DSA for blood-vessel blockages", "रक्तवाहिन्यांमधील अडथळ्यांसाठी कॅथ लॅब व डीएसए"),
      bi("Physiotherapy department for recovery", "पुनर्वसनासाठी स्वतंत्र फिजीओथेरपी विभाग"),
    ],
    guide: "stroke",
  },
  {
    slug: "head-injury-trauma",
    icon: "ambulance",
    title: bi("Head Injury & Accident Care", "हेड इंजुरी व ॲक्सिडेंट उपचार"),
    short: bi("Immediate treatment for accidents and head injuries, backed by CT and neurosurgery.", "अपघात व डोक्याच्या दुखापतीवर तात्काळ उपचार — सीटी व न्यूरोसर्जरीच्या सुविधेसह."),
    long: bi(
      "After a road accident or a fall, a quick scan and a neurosurgeon's assessment can make all the difference. The centre offers immediate accident care, CT scanning for brain bleeds and skull or spine fractures, and an air-conditioned ICU, supported by a 24-hour ambulance service.",
      "रस्ते अपघात किंवा पडल्यानंतर तातडीने स्कॅन आणि न्यूरोसर्जनची तपासणी होणे अत्यंत महत्त्वाचे असते. येथे ॲक्सिडेंटवरील तात्काळ उपचार, मेंदूतील रक्तस्राव तसेच कवटी व मणक्याच्या फ्रॅक्चरसाठी सीटी स्कॅन आणि वातानुकुलीत अतिदक्षता विभागाची सुविधा २४ तास रुग्णवाहिकेसह उपलब्ध आहे."
    ),
    points: [
      bi("Immediate accident treatment facility", "ॲक्सिडेंटवरील तात्काळ उपचार सुविधा"),
      bi("CT for extradural / subdural haemorrhage, intracerebral haematoma", "एक्स्ट्रा-ड्युरल / सबड्युरल हेमरेज, इंट्रासेरेब्रल हेमॅटोमासाठी सीटी"),
      bi("Skull and spine fracture diagnosis", "कवटी व मणक्याच्या फ्रॅक्चरचे निदान"),
      bi("3D-CT of face, knee, ankle, shoulder, elbow, foot and wrist", "चेहरा, गुडघा, घोटा, खांदा, कोपर, पाऊल व मनगटाचे ३डी-सीटी"),
      bi("24-hour ambulance", "२४ तास रुग्णवाहिकेची सोय"),
    ],
    guide: "head-injury",
  },
  {
    slug: "brain-tumour-surgery",
    icon: "stethoscope",
    title: bi("Endoscopic Brain Tumour Surgery", "एन्डोस्कोपिक ब्रेन ट्यूमर सर्जरी"),
    short: bi("Diagnosis with MRI and spectroscopy, and endoscopic brain tumour surgery.", "एमआरआय व स्पेक्ट्रोस्कोपीद्वारे निदान आणि एन्डोस्कोपिक ब्रेन ट्यूमर शस्त्रक्रिया."),
    long: bi(
      "Brain tumours need accurate imaging before any decision is made. The 1.5 T MRI supports spectroscopy, CSF flow study, BOLD fMRI and fibre tractography, and endoscopic brain tumour surgery is available under the care of a neurosurgeon.",
      "ब्रेन ट्यूमरमध्ये कोणताही निर्णय घेण्यापूर्वी अचूक इमेजिंग आवश्यक असते. १.५ टी एमआरआयमध्ये स्पेक्ट्रोस्कोपी, सीएसएफ फ्लो स्टडी, बोल्ड एफएमआरआय व फायबर ट्रॅक्टोग्राफी या सुविधा आहेत आणि न्यूरोसर्जनच्या देखरेखीखाली एन्डोस्कोपिक ब्रेन ट्यूमर शस्त्रक्रिया उपलब्ध आहे."
    ),
    points: [
      bi("Endoscopic brain tumour surgery", "एन्डोस्कोपिक ब्रेन ट्यूमर सर्जरी"),
      bi("Spectroscopy, CSF flow study, BOLD fMRI, fibre tractography", "स्पेक्ट्रोस्कोपी, सीएसएफ फ्लो स्टडी, बोल्ड एफएमआरआय, फायबर ट्रॅक्टोग्राफी"),
      bi("Early detection of tumours of brain, spine and body organs", "मेंदू, मणका व शरीरातील अवयवांच्या ट्यूमरचे निदान"),
      bi("Neuro-ICU care after surgery", "शस्त्रक्रियेनंतर न्यूरो-आयसीयू देखभाल"),
    ],
    guide: "brain-tumour",
  },
  {
    slug: "spine-surgery",
    icon: "bone",
    title: bi("Endoscopic Spine Surgery", "एन्डोस्कोपिक स्पाईन सर्जरी"),
    short: bi("Assessment and endoscopic surgery for disc, spinal-cord and spinal injury problems.", "डिस्क, मणक्याचे आजार व दुखापतींसाठी तपासणी आणि एन्डोस्कोपिक शस्त्रक्रिया."),
    long: bi(
      "Neck pain, back pain and leg weakness often start in the spine. MRI shows discs, nerves and the spinal cord clearly, and endoscopic spine surgery is available when surgery is the right choice after assessment.",
      "मानदुखी, पाठदुखी, कंबरदुखी व पायातील कमजोरी यांचे मूळ अनेकदा मणक्यात असते. एमआरआयमध्ये डिस्क, नसा व मज्जारज्जू स्पष्ट दिसतात आणि तपासणीनंतर शस्त्रक्रिया योग्य ठरल्यास एन्डोस्कोपिक स्पाईन सर्जरी उपलब्ध आहे."
    ),
    points: [
      bi("Endoscopic spine surgery", "एन्डोस्कोपिक स्पाईन सर्जरी"),
      bi("Diagnosis of disc prolapse, spinal-cord disease, spinal TB and cancer", "डिस्क प्रोलॅप्स, मणक्याचे आजार, मणक्याचा क्षयरोग व कॅन्सरचे निदान"),
      bi("Joint, ligament and cartilage assessment by MRI", "एमआरआयद्वारे सांधे, लिगामेंट व कार्टिलेज तपासणी"),
      bi("Dedicated physiotherapy department", "स्वतंत्र फिजीओथेरपी विभाग"),
    ],
    guide: "spine",
  },
  {
    slug: "cath-lab-dsa",
    icon: "activity",
    title: bi("Cath Lab & DSA (Philips Azurion 5M20)", "कॅथ लॅब व डीएसए (फिलिप्स अझुरियन ५एम२०)"),
    short: bi("Blood-vessel imaging and treatment of brain and body vessel blockages.", "मेंदू व शरीरातील रक्तवाहिन्यांचे इमेजिंग आणि अडथळ्यांवर उपचार."),
    long: bi(
      "The Cath Lab with DSA (Digital Subtraction Angiography) machine lets doctors see and treat problems inside blood vessels — blockages that supply the brain, weak vessel walls (aneurysm) and tangled vessels (AV malformation).",
      "डीएसए (डिजिटल सबट्रॅक्शन अँजिओग्राफी) मशीनसह कॅथ लॅबमध्ये रक्तवाहिन्यांमधील समस्या — मेंदूला पुरवठा करणाऱ्या वाहिन्यांतील अडथळे, नसांचा फुगवटा (अन्युरिझम) व नसांची गुंतागुंत (एव्ही मॅलफॉर्मेशन) — पाहून त्यावर उपचार करता येतात."
    ),
    points: [
      bi("Blockages in brain-supplying vessels", "मेंदूला पुरवठा करणाऱ्या वाहिन्यांतील अडथळे"),
      bi("Aneurysm and AV malformation", "अन्युरिझम (नसांचा फुगवटा) व एव्ही मॅलफॉर्मेशन"),
      bi("Cardiac angiography", "कार्डियाक अँजिओग्राफी"),
      bi("Carotid artery stenosis, pulmonary embolism, acute limb ischaemia, renal artery stenosis", "कॅरोटिड आर्टरी स्टेनोसिस, पल्मोनरी एम्बोलिझम, ॲक्यूट लिंब इस्केमिया, रीनल आर्टरी स्टेनोसिस"),
    ],
  },
  {
    slug: "mri-ct-imaging",
    icon: "scan",
    title: bi("MRI & CT Scan", "एमआरआय व सीटी स्कॅन"),
    short: bi("1.5 T Siemens MAGNETOM Sempra MRI and a high-speed multislice Siemens SOMATOM CT.", "१.५ टी सिमेन्स मॅग्नेटोम सेम्प्रा एमआरआय आणि हाय-स्पीड मल्टीस्लाईस सिमेन्स सोमाटोम सीटी."),
    long: bi(
      "Both scanners are made by Siemens, Germany. The MRI can detect a stroke early and shows the brain, spine, joints and organs in detail. The high-speed multislice CT gives quick answers in head injury and also covers chest, face, joints and sinuses.",
      "दोन्ही स्कॅनर जर्मनीतील सिमेन्स कंपनीचे आहेत. एमआरआयमुळे स्ट्रोकचे लवकर निदान होते तसेच मेंदू, मणका, सांधे व अवयवांची सविस्तर तपासणी होते. हाय-स्पीड मल्टीस्लाईस सीटीमुळे हेड इंजुरीमध्ये त्वरित निदान होते आणि छाती, चेहरा, सांधे व सायनसचीही तपासणी करता येते."
    ),
    points: [
      bi("1.5 T MRI: stroke, epilepsy, facial palsy, trigeminal neuralgia, tumours", "१.५ टी एमआरआय: स्ट्रोक, एपिलेप्सी, फेशियल पाल्सी, ट्रायजेमिनल न्यूरॅल्जिया, ट्यूमर"),
      bi("MRI of joints: osteoarthritis, ligament tear, cartilage degeneration, synovitis", "सांध्यांचा एमआरआय: ऑस्टिओ-आर्थरायटिस, लिगामेंट टीअर, कार्टिलेज डिजनरेशन, सायनोव्हायटिस"),
      bi("CT head injury, skull & spine fractures, 3D-CT", "सीटी — हेड इंजुरी, कवटी व मणक्याचे फ्रॅक्चर, ३डी-सीटी"),
      bi("CT-Thorax / HRCT, CT-PNS", "सीटी-थोरॅक्स / एचआरसीटी, सीटी-पीएनएस"),
    ],
  },
  {
    slug: "neuro-icu",
    icon: "bed",
    title: bi("ICU & Critical Care", "अतिदक्षता विभाग (आयसीयू)"),
    short: bi("Well-equipped air-conditioned ICU with central monitors, ventilators and central oxygen.", "सुसज्ज वातानुकुलीत आयसीयू — सेंट्रल मॉनिटर्स, व्हेंटीलेटर्स व सेंट्रल ऑक्सिजनसह."),
    long: bi(
      "Critically ill neurological and accident patients are cared for in a well-equipped, air-conditioned ICU with central oxygen and suction, central monitors and up-to-date ventilators. Special and deluxe air-conditioned rooms are available for other patients.",
      "गंभीर न्यूरोलॉजिकल व अपघातग्रस्त रुग्णांना सेंट्रल ऑक्सिजन व सक्शन सिस्टीम, सेंट्रल मॉनिटर्स आणि अद्ययावत व्हेंटीलेटर्ससह सुसज्ज वातानुकुलीत अतिदक्षता विभागात उपचार दिले जातात. इतर रुग्णांसाठी स्पेशल व डिलक्स वातानुकुलीत रूम्स उपलब्ध आहेत."
    ),
    points: [
      bi("Air-conditioned ICU", "सुसज्ज व वातानुकुलीत अतिदक्षता विभाग"),
      bi("Central oxygen & central suction", "सेंट्रल ऑक्सिजन व सेंट्रल सक्शन सिस्टीम"),
      bi("Central monitoring and up-to-date ventilators", "सेंट्रल मॉनिटर्स व अद्ययावत व्हेंटीलेटर्स"),
      bi("Special & deluxe air-conditioned rooms", "स्पेशल व डिलक्स वातानुकुलीत रूम्स"),
    ],
  },
  {
    slug: "diagnostics-rehab",
    icon: "waves",
    title: bi("EEG, EMG, Physiotherapy & Counselling", "ईईजी, ईएमजी, फिजीओथेरपी व समुपदेशन"),
    short: bi("Brain and nerve tests, sonography, 2D Echo, physiotherapy and counselling under one roof.", "मेंदू व नसांच्या चाचण्या, सोनोग्राफी, 2D Echo, फिजीओथेरपी व समुपदेशन — एकाच छताखाली."),
    long: bi(
      "Beyond scans, the centre offers EEG (brain tracing) and EMG (nerve and muscle test), sonography and 2D Echo, a separate physiotherapy department for recovery, and counselling services for patients and families.",
      "स्कॅनशिवाय येथे ईईजी (मेंदूचा आलेख), ईएमजी (नस व स्नायू तपासणी), सोनोग्राफी व 2D Echo, पुनर्वसनासाठी स्वतंत्र फिजीओथेरपी विभाग तसेच रुग्ण व कुटुंबीयांसाठी समुपदेशन सेवा उपलब्ध आहे."
    ),
    points: [
      bi("EEG & EMG", "ईईजी व ईएमजी (मेंदूचा आलेख)"),
      bi("Sonography & 2D Echo machine", "सोनोग्राफी व 2D Echo मशिन"),
      bi("Separate physiotherapy department", "स्वतंत्र फिजीओथेरपी विभाग"),
      bi("Counselling service", "समुपदेशन सेवा"),
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
