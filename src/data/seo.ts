import { bi, type Bi } from "./bi";

/**
 * One title + description per page, each aimed at one search phrase so pages do not compete.
 * Titles ≈ 60 characters or less, descriptions ≈ 155 or less. Marathi lines need a native-speaker check.
 */
export interface SeoText { title: Bi; description: Bi }

export const pageSeo: Record<string, SeoText> = {
  "/": {
    title: bi("Neuro Hospital in Latur | Ashwini Accident and Neuro Care Center", "लातूरमधील न्यूरो हॉस्पिटल | अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर"),
    description: bi(
      "24-hour neuro and accident hospital in Latur: stroke care, head injury, endoscopic brain and spine surgery, 1.5 T MRI, CT, Cath Lab and ICU.",
      "लातूरमधील २४ तास न्यूरो व अपघात रुग्णालय: स्ट्रोक उपचार, हेड इंजुरी, एन्डोस्कोपिक ब्रेन व स्पाईन सर्जरी, १.५ टी एमआरआय, सीटी, कॅथ लॅब व आयसीयू."
    ),
  },
  "/about": {
    title: bi("About Us | Ashwini Neuro Care, Neuro & Trauma Hospital, Latur", "आमच्याबद्दल | अश्विनी न्यूरो केअर, लातूर"),
    description: bi(
      "Ashwini Accident & Neuro Care Center, Ausa Road, Latur: brain, spine, stroke and accident care with imaging and ICU under one roof.",
      "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, औसा रोड, लातूर: मेंदू, मणका, स्ट्रोक व अपघात उपचार, इमेजिंग व आयसीयू एकाच छताखाली."
    ),
  },
  "/services": {
    title: bi("Neuro, Stroke & Trauma Services in Latur | Ashwini Neuro Care", "न्यूरो, स्ट्रोक व ट्रॉमा सेवा, लातूर | अश्विनी न्यूरो केअर"),
    description: bi(
      "Stroke care, head injury and accident treatment, endoscopic brain and spine surgery, Cath Lab, MRI, CT, ICU, EEG, EMG and physiotherapy in Latur.",
      "लातूरमध्ये स्ट्रोक उपचार, हेड इंजुरी व अपघात उपचार, एन्डोस्कोपिक ब्रेन व स्पाईन सर्जरी, कॅथ लॅब, एमआरआय, सीटी, आयसीयू, ईईजी, ईएमजी व फिजीओथेरपी."
    ),
  },
  "/health-guide": {
    title: bi("Health Guide: Stroke, Head Injury, Spine | Ashwini Neuro Care", "आरोग्य मार्गदर्शन: स्ट्रोक, हेड इंजुरी, मणका | अश्विनी न्यूरो केअर"),
    description: bi(
      "Warning signs, first aid and when to see a doctor for stroke, head injury, spine problems, fits and brain tumours. Written for families in Latur.",
      "स्ट्रोक, हेड इंजुरी, मणक्याचे आजार, फिट्स व ब्रेन ट्यूमर: धोक्याची लक्षणे, प्रथमोपचार आणि डॉक्टरांकडे केव्हा जावे."
    ),
  },
  "/doctors": {
    title: bi("Neurosurgeon & Radiologist in Latur | Ashwini Neuro Care", "लातूरमधील न्यूरोसर्जन व रेडिओलॉजिस्ट | अश्विनी न्यूरो केअर"),
    description: bi(
      "Meet Dr. Sudhir Fattepurkar, neurosurgeon, and Dr. (Mrs.) Geeta Fattepurkar, radiologist, at Ashwini Accident & Neuro Care Center, Latur.",
      "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूर येथील न्यूरोसर्जन डॉ. सुधीर फत्तेपूरकर व रेडिओलॉजिस्ट डॉ. सौ. गीता फत्तेपूरकर."
    ),
  },
  "/facilities": {
    title: bi("Facilities: 1.5 T MRI, CT, Cath Lab, ICU | Ashwini Neuro Care", "सुविधा: १.५ टी एमआरआय, सीटी, कॅथ लॅब, आयसीयू | अश्विनी न्यूरो केअर"),
    description: bi(
      "1.5 T Siemens MRI, multislice CT, Philips Cath Lab and DSA, air-conditioned ICU, EEG, EMG, physiotherapy and 24-hour ambulance in Latur.",
      "१.५ टी सिमेन्स एमआरआय, मल्टीस्लाईस सीटी, फिलिप्स कॅथ लॅब व डीएसए, वातानुकुलीत आयसीयू, ईईजी, ईएमजी, फिजीओथेरपी व २४ तास रुग्णवाहिका."
    ),
  },
  "/gallery": {
    title: bi("Hospital Photos: Cath Lab, OT, ICU | Ashwini Neuro Care Latur", "रुग्णालयाचे फोटो: कॅथ लॅब, ओटी, आयसीयू | अश्विनी न्यूरो केअर"),
    description: bi(
      "Photos of Ashwini Accident & Neuro Care Center, Latur: Cath Lab, operation theatres, ICU, patient rooms, reception and waiting area.",
      "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर, लातूरचे फोटो: कॅथ लॅब, ऑपरेशन थिएटर, आयसीयू, रुग्ण कक्ष, रिसेप्शन व प्रतीक्षा कक्ष."
    ),
  },
  "/contact": {
    title: bi("Contact & Appointment | Ashwini Neuro Care, Ausa Road, Latur", "संपर्क व अपॉइंटमेंट | अश्विनी न्यूरो केअर, औसा रोड, लातूर"),
    description: bi(
      "24-hour emergency 02382-225611, stroke helpline 848284 3108. Address, OPD hours, directions and WhatsApp appointment requests.",
      "२४ तास आपत्कालीन ०२३८२-२२५६११, स्ट्रोक हेल्पलाइन ८४८२८४ ३१०८. पत्ता, ओपीडी वेळ, मार्ग व व्हॉट्सॲप अपॉइंटमेंट."
    ),
  },
  "/privacy-policy": {
    title: bi("Privacy Policy | Ashwini Neuro Care, Latur", "गोपनीयता धोरण | अश्विनी न्यूरो केअर"),
    description: bi(
      "How Ashwini Accident & Neuro Care Center collects, uses and protects the personal and health information you share through this website.",
      "या वेबसाइटद्वारे दिलेली वैयक्तिक व आरोग्य माहिती आम्ही कशी गोळा करतो, वापरतो व सुरक्षित ठेवतो."
    ),
  },
  "/terms": {
    title: bi("Terms of Use | Ashwini Neuro Care, Latur", "वापराच्या अटी | अश्विनी न्यूरो केअर"),
    description: bi(
      "Terms for using the Ashwini Accident & Neuro Care Center website, including medical information, appointment requests and emergencies.",
      "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटरची वेबसाइट वापरण्याच्या अटी."
    ),
  },
};

export const serviceSeo: Record<string, SeoText> = {
  "stroke-care": {
    title: bi("Stroke Treatment in Latur | 24-Hour Stroke Care", "लातूरमध्ये स्ट्रोक (लकवा) उपचार | २४ तास स्ट्रोक केअर"),
    description: bi(
      "Stroke and paralysis care in Latur with a stroke helpline, CT, 1.5 T MRI, Cath Lab and ICU. Know the signs, the tests and what to do. Call 848284 3108.",
      "लातूरमध्ये स्ट्रोक / लकवा उपचार: स्ट्रोक हेल्पलाइन, सीटी, १.५ टी एमआरआय, कॅथ लॅब व आयसीयू. हेल्पलाइन ८४८२८४ ३१०८."
    ),
  },
  "head-injury-trauma": {
    title: bi("Head Injury and Accident Treatment in Latur", "लातूरमध्ये हेड इंजुरी व अपघात उपचार"),
    description: bi(
      "24-hour accident and head injury care in Latur: CT scan, neurosurgery and ICU, with ambulance. Warning signs and when to come in. Call 02382-225611.",
      "लातूरमध्ये २४ तास अपघात व हेड इंजुरी उपचार: सीटी स्कॅन, न्यूरोसर्जरी, आयसीयू व रुग्णवाहिका. फोन ०२३८२-२२५६११."
    ),
  },
  "brain-tumour-surgery": {
    title: bi("Brain Surgery in Latur | Endoscopic Brain Tumour Surgery", "लातूरमध्ये ब्रेन सर्जरी | एन्डोस्कोपिक ब्रेन ट्यूमर सर्जरी"),
    description: bi(
      "Brain tumour diagnosis with 1.5 T MRI, spectroscopy and tractography, and endoscopic brain tumour surgery by a neurosurgeon in Latur.",
      "१.५ टी एमआरआय, स्पेक्ट्रोस्कोपी व ट्रॅक्टोग्राफीद्वारे ब्रेन ट्यूमरचे निदान आणि लातूरमध्ये एन्डोस्कोपिक ब्रेन ट्यूमर शस्त्रक्रिया."
    ),
  },
  "spine-surgery": {
    title: bi("Spine Hospital in Latur | Endoscopic Spine Surgery", "लातूरमधील स्पाईन हॉस्पिटल | एन्डोस्कोपिक स्पाईन सर्जरी"),
    description: bi(
      "Back pain, slipped disc, sciatica and spinal injury care in Latur: spine MRI, physiotherapy and endoscopic spine surgery when needed.",
      "लातूरमध्ये पाठदुखी, स्लिप डिस्क, सायटिका व मणक्याच्या इजेवर उपचार: एमआरआय, फिजीओथेरपी व गरज असल्यास एन्डोस्कोपिक स्पाईन सर्जरी."
    ),
  },
  "cath-lab-dsa": {
    title: bi("Cath Lab & DSA Angiography in Latur | Philips Azurion", "लातूरमध्ये कॅथ लॅब व डीएसए अँजिओग्राफी"),
    description: bi(
      "Philips Azurion 5M20 Cath Lab in Latur for DSA, brain and cardiac angiography, aneurysm, AV malformation and vessel blockages.",
      "लातूरमध्ये फिलिप्स अझुरियन ५एम२० कॅथ लॅब: डीएसए, मेंदू व हृदयाची अँजिओग्राफी, अन्युरिझम, एव्ही मॅलफॉर्मेशन व रक्तवाहिन्यांचे अडथळे."
    ),
  },
  "mri-ct-imaging": {
    title: bi("1.5 T MRI & CT Scan in Latur | Ashwini Neuro Care", "लातूरमध्ये १.५ टी एमआरआय व सीटी स्कॅन"),
    description: bi(
      "Siemens 1.5 T MRI and high-speed multislice CT in Latur: brain, spine, joints, HRCT chest, 3D-CT. Emergency scans 24 hours.",
      "लातूरमध्ये सिमेन्स १.५ टी एमआरआय व हाय-स्पीड मल्टीस्लाईस सीटी: मेंदू, मणका, सांधे, एचआरसीटी, ३डी-सीटी. आपत्कालीन स्कॅन २४ तास."
    ),
  },
  "neuro-icu": {
    title: bi("ICU & Critical Care in Latur | Ashwini Neuro Care", "लातूरमध्ये आयसीयू व अतिदक्षता उपचार"),
    description: bi(
      "Air-conditioned ICU in Latur with ventilators, central monitors, central oxygen and suction for stroke, head injury and post-surgery care.",
      "लातूरमध्ये वातानुकुलीत आयसीयू: व्हेंटीलेटर्स, सेंट्रल मॉनिटर्स, सेंट्रल ऑक्सिजन व सक्शन. स्ट्रोक, हेड इंजुरी व शस्त्रक्रियेनंतरची देखभाल."
    ),
  },
  "diagnostics-rehab": {
    title: bi("EEG, EMG & Physiotherapy in Latur | Ashwini Neuro Care", "लातूरमध्ये ईईजी, ईएमजी व फिजीओथेरपी"),
    description: bi(
      "EEG, EMG and nerve tests, sonography, 2D Echo, physiotherapy and counselling in Latur, in the same building as the neuro team.",
      "लातूरमध्ये ईईजी, ईएमजी व नसांच्या चाचण्या, सोनोग्राफी, 2D Echo, फिजीओथेरपी व समुपदेशन."
    ),
  },
};

export const guideSeo: Record<string, SeoText> = {
  stroke: {
    title: bi("Stroke Symptoms (BE FAST) and What to Do | Latur", "स्ट्रोकची लक्षणे (BE FAST) व काय करावे | लातूर"),
    description: bi(
      "Recognise a stroke with BE FAST, what to do in the first hour and what not to do. Stroke helpline in Latur: 848284 3108.",
      "BE FAST ने स्ट्रोक ओळखा, पहिल्या तासात काय करावे व काय टाळावे. लातूर स्ट्रोक हेल्पलाइन: ८४८२८४ ३१०८."
    ),
  },
  "head-injury": {
    title: bi("Head Injury First Aid and Danger Signs | Latur", "हेड इंजुरी प्रथमोपचार व धोक्याची लक्षणे | लातूर"),
    description: bi(
      "Danger signs after a head injury or road accident, first aid at the scene and when to go to emergency. 24-hour care in Latur: 02382-225611.",
      "हेड इंजुरी किंवा अपघातानंतरची धोक्याची लक्षणे, घटनास्थळी प्रथमोपचार व आपत्कालीन विभागात केव्हा जावे."
    ),
  },
  spine: {
    title: bi("Back Pain, Slipped Disc & Sciatica: Red Flags | Latur", "पाठदुखी, स्लिप डिस्क व सायटिका: धोक्याची लक्षणे"),
    description: bi(
      "Causes of back and neck pain, red-flag symptoms that need urgent care, and when to see a spine specialist in Latur.",
      "पाठ व मानदुखीची कारणे, तातडीची गरज दर्शवणारी लक्षणे आणि लातूरमध्ये मणक्याच्या तज्ञांकडे केव्हा जावे."
    ),
  },
  epilepsy: {
    title: bi("Fits (Epilepsy): First Aid and When to Worry | Latur", "फिट्स (एपिलेप्सी): प्रथमोपचार व काळजी केव्हा घ्यावी"),
    description: bi(
      "What to do and not do during a fit, when a seizure is an emergency, and how EEG and MRI help find the cause.",
      "फिट आल्यास काय करावे व काय टाळावे, फिट आपत्कालीन केव्हा ठरते, आणि ईईजी व एमआरआय कारण शोधण्यास कशी मदत करतात."
    ),
  },
  "brain-tumour": {
    title: bi("Brain Tumour Symptoms, Tests and Treatment | Latur", "ब्रेन ट्यूमरची लक्षणे, तपासण्या व उपचार | लातूर"),
    description: bi(
      "Early signs of a brain tumour, how MRI finds it, and treatment options including endoscopic brain tumour surgery in Latur.",
      "ब्रेन ट्यूमरची सुरुवातीची लक्षणे, एमआरआयद्वारे निदान आणि लातूरमध्ये एन्डोस्कोपिक शस्त्रक्रियेसह उपचार पर्याय."
    ),
  },
};
