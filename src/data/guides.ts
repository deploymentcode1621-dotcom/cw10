import { bi, type Bi } from "./bi";

export interface Guide {
  slug: string;
  emergency: boolean;
  icon: "brain" | "ambulance" | "bone" | "zap" | "activity" | "waves";
  title: Bi;
  nav: Bi; // short label for menus
  tagline: Bi;
  intro: Bi;
  warning: Bi[]; // symptoms / warning signs
  causes: Bi[]; // causes / risk factors
  causesTitle: Bi;
  doSteps: Bi[]; // what to do – ordered
  doNot: Bi[];
  help: Bi[]; // how Ashwini Neuro Care can help (brochure based)
  callWhen: Bi;
  service?: string;
}

/**
 * General public-health information only. It is not a substitute for a doctor's advice.
 * Symptoms / causes for stroke come from the hospital brochure.
 */
export const guides: Guide[] = [
  {
    slug: "stroke",
    emergency: true,
    icon: "brain",
    title: bi("Stroke (Brain Attack / Paralysis)", "मेंदूचा झटका / लकवा / अर्धांगवायू (स्ट्रोक)"),
    nav: bi("Stroke", "स्ट्रोक"),
    tagline: bi("Every minute counts — recognise it, act fast.", "प्रत्येक मिनिट महत्त्वाचा — लक्षणे ओळखा, तात्काळ कृती करा."),
    intro: bi(
      "A stroke is a disease of the blood vessels of the brain. Blood flow stops because a clot blocks a vessel, or because a vessel bleeds. Brain cells begin to be damaged within minutes, so it is always treated as an emergency.",
      "मेंदूचा झटका हा मेंदूतील रक्तवाहिन्यांचा आजार आहे. रक्तवाहिनीत गुठळी झाल्याने किंवा रक्तस्राव झाल्याने मेंदूचा रक्तप्रवाह थांबतो. काही मिनिटांतच मेंदूच्या पेशींना इजा होऊ लागते, म्हणून ही नेहमीच आपत्कालीन स्थिती मानली जाते."
    ),
    warning: [
      bi("Face drooping on one side", "चेहरा एका बाजूस झुकणे"),
      bi("Weakness or numbness in one arm or leg", "एका हातामध्ये किंवा पायामध्ये कमजोरी जाणवणे"),
      bi("Difficulty speaking or understanding speech", "बोलण्यात किंवा समजण्यात अडचण"),
      bi("Sudden dizziness, loss of balance or trouble walking", "अचानक चक्कर येणे, तोल जाणे, चालण्यास त्रास"),
      bi("Sudden vision changes or severe headache", "अचानक दृष्टीत बदल किंवा तीव्र डोकेदुखी"),
      bi("Fits or sudden collapse", "फिट्स येणे किंवा अचानक बेशुद्ध पडणे"),
    ],
    causesTitle: bi("Causes & risk factors", "कारणे व धोके वाढवणारे घटक"),
    causes: [
      bi("High blood pressure", "उच्च रक्तदाब"),
      bi("Diabetes", "मधुमेह"),
      bi("High cholesterol", "उच्च कोलेस्ट्रॉल"),
      bi("Smoking and alcohol", "धूम्रपान व मद्यपान"),
      bi("Obesity", "लठ्ठपणा"),
      bi("Heart disease", "हृदयरोग"),
      bi("Family history (heredity)", "अनुवंशिकता"),
    ],
    doSteps: [
      bi("Note the time the symptoms began (or when the person was last normal).", "लक्षणे केव्हा सुरू झाली (किंवा रुग्ण शेवटचा केव्हा सामान्य होता) ती वेळ लिहून ठेवा."),
      bi("Call the stroke helpline 848284 3108 or an ambulance straight away — do not wait to see if it passes.", "लगेच स्ट्रोक हेल्पलाइन ८४८२८४ ३१०८ वर किंवा रुग्णवाहिकेसाठी फोन करा — लक्षणे आपोआप जातील का याची वाट पाहू नका."),
      bi("Keep the person lying down with the head slightly raised; loosen tight clothing.", "रुग्णाला झोपवा, डोके थोडे उंच ठेवा आणि घट्ट कपडे सैल करा."),
      bi("If the person vomits or is drowsy, gently turn them onto their side.", "उलटी होत असल्यास किंवा गुंगी असल्यास रुग्णाला हळुवारपणे कुशीवर वळवा."),
      bi("Give nothing by mouth — no food, water or tablets — until a doctor says so.", "डॉक्टर सांगेपर्यंत तोंडाने काहीही देऊ नका — अन्न, पाणी किंवा गोळ्या नाही."),
      bi("Go to the hospital by ambulance and carry the medicine list and old reports.", "रुग्णवाहिकेने रुग्णालयात जा आणि औषधांची यादी व जुने रिपोर्ट सोबत घ्या."),
    ],
    doNot: [
      bi("Do not wait for the symptoms to pass or 'sleep it off'.", "लक्षणे आपोआप जातील म्हणून थांबू नका किंवा 'झोपून बरे होईल' असे समजू नका."),
      bi("Do not give food, water or home remedies.", "अन्न, पाणी किंवा घरगुती उपाय देऊ नका."),
      bi("Do not drive the patient yourself if an ambulance is available.", "रुग्णवाहिका उपलब्ध असल्यास रुग्णाला स्वतः गाडी चालवून नेऊ नका."),
    ],
    help: [
      bi("Specialised STROKE Care Center with helpline 848284 3108", "विशेष स्ट्रोक केअर सेंटर — हेल्पलाइन ८४८२८४ ३१०८"),
      bi("1.5 T MRI and high-speed CT for early diagnosis", "लवकर निदानासाठी १.५ टी एमआरआय व हाय-स्पीड सीटी"),
      bi("Cath Lab & DSA for blocked brain vessels", "मेंदूच्या अडथळ्यांसाठी कॅथ लॅब व डीएसए"),
      bi("ICU, 24-hour ambulance and physiotherapy", "आयसीयू, २४ तास रुग्णवाहिका व फिजीओथेरपी"),
    ],
    callWhen: bi("Call immediately if even ONE sign appears suddenly.", "यातील एखादे लक्षणही अचानक दिसल्यास तात्काळ फोन करा."),
    service: "stroke-care",
  },
  {
    slug: "head-injury",
    emergency: true,
    icon: "ambulance",
    title: bi("Head Injury & Accident Trauma", "डोक्याची दुखापत व अपघात (ट्रॉमा)"),
    nav: bi("Accident / Trauma", "अपघात / ट्रॉमा"),
    tagline: bi("After an accident, the first hour matters.", "अपघातानंतरचा पहिला तास महत्त्वाचा."),
    intro: bi(
      "A blow to the head can cause bleeding inside the skull, bruising of the brain or a fracture even when the outside looks minor. Accident victims may also have hidden neck and spine injuries, so how they are moved matters.",
      "डोक्यावर मार लागल्यास बाहेरून किरकोळ दिसले तरी कवटीच्या आत रक्तस्राव, मेंदूला मार किंवा फ्रॅक्चर होऊ शकते. अपघातग्रस्तांच्या मान व मणक्यालाही छुपी इजा असू शकते, म्हणून त्यांना कसे हलवले जाते हे महत्त्वाचे असते."
    ),
    warning: [
      bi("Loss of consciousness, even briefly", "क्षणभर का होईना बेशुद्ध होणे"),
      bi("Repeated vomiting or increasing drowsiness", "वारंवार उलट्या किंवा वाढती गुंगी"),
      bi("Worsening headache or confusion", "वाढणारी डोकेदुखी किंवा गोंधळ"),
      bi("Fits, weakness or unequal pupils", "फिट्स, कमजोरी किंवा बाहुल्यांचा आकार असमान असणे"),
      bi("Blood or clear fluid from nose or ears", "नाक किंवा कानातून रक्त / पाणी येणे"),
    ],
    causesTitle: bi("Common causes", "सामान्य कारणे"),
    causes: [
      bi("Road accidents (two-wheeler without helmet)", "रस्ते अपघात (हेल्मेटशिवाय दुचाकी)"),
      bi("Falls from height or at home", "उंचावरून किंवा घरी पडणे"),
      bi("Assault or sports injuries", "मारहाण किंवा खेळातील दुखापती"),
      bi("Workplace and farm accidents", "कामाच्या ठिकाणी व शेतातील अपघात"),
    ],
    doSteps: [
      bi("Call an ambulance: 02382-225611. Keep the person still.", "रुग्णवाहिकेसाठी फोन करा: ०२३८२-२२५६११. रुग्णाला हलवू नका."),
      bi("Suspect a neck or spine injury — support the head and neck and avoid twisting or bending.", "मान किंवा मणक्याला इजा असल्याचे समजा — डोके व मान आधाराने स्थिर ठेवा, वाकवू किंवा फिरवू नका."),
      bi("Press a clean cloth on bleeding wounds. Do not press on a dented skull.", "रक्तस्राव होत असल्यास स्वच्छ कापडाने दाबा. कवटी खड्डा पडल्यासारखी असल्यास दाबू नका."),
      bi("If the person vomits, roll the whole body together to the side, keeping head and spine in line.", "उलटी झाल्यास डोके व मणका एका रेषेत ठेवून संपूर्ण शरीर एकत्र कुशीवर वळवा."),
      bi("Note how the injury happened and the time; keep the person warm and talk to them.", "दुखापत कशी व केव्हा झाली ते लक्षात ठेवा; रुग्णाला उबदार ठेवा आणि त्याच्याशी बोलत राहा."),
    ],
    doNot: [
      bi("Do not give food or water.", "अन्न किंवा पाणी देऊ नका."),
      bi("Do not remove a helmet unless it blocks breathing.", "श्वसनास अडथळा नसल्यास हेल्मेट काढू नका."),
      bi("Do not pull out objects stuck in a wound.", "जखमेत अडकलेली वस्तू ओढून काढू नका."),
    ],
    help: [
      bi("Immediate accident treatment facility", "ॲक्सिडेंटवरील तात्काळ उपचार सुविधा"),
      bi("High-speed CT: brain haemorrhage, skull fractures, 3D-CT", "हाय-स्पीड सीटी: ब्रेन हेमरेज, कवटी फ्रॅक्चर, ३डी-सीटी"),
      bi("Neurosurgeon-led head injury treatment and ICU", "न्यूरोसर्जनच्या नेतृत्वाखाली हेड इंजुरी उपचार व आयसीयू"),
      bi("24-hour ambulance", "२४ तास रुग्णवाहिका"),
    ],
    callWhen: bi("Any head injury with vomiting, drowsiness, fits or loss of consciousness needs urgent care.", "उलटी, गुंगी, फिट्स किंवा बेशुद्धावस्थेसह कोणत्याही डोक्याच्या दुखापतीस तातडीचे उपचार आवश्यक आहेत."),
    service: "head-injury-trauma",
  },
  {
    slug: "spine",
    emergency: false,
    icon: "bone",
    title: bi("Spine, Neck & Back Problems", "मणका, मान व पाठीचे आजार"),
    nav: bi("Spine", "मणका (स्पाईन)"),
    tagline: bi("Pain that travels, numbness and weak legs should not be ignored.", "पसरत जाणारी वेदना, बधिरता व पायातील कमजोरी दुर्लक्षित करू नका."),
    intro: bi(
      "The spine protects the spinal cord and carries nerves to the arms and legs. Disc problems, narrowing of the spinal canal, injuries, infection such as spinal TB, and tumours can press on these nerves.",
      "मणका मज्जारज्जूचे संरक्षण करतो आणि हात-पायांकडे जाणाऱ्या नसा वाहून नेतो. डिस्कचे आजार, मणक्याच्या नलिकेचे अरुंद होणे, दुखापती, मणक्याचा क्षयरोगासारखा संसर्ग आणि ट्यूमर यामुळे या नसांवर दाब येऊ शकतो."
    ),
    warning: [
      bi("Neck, back or lower-back pain that keeps coming back", "वारंवार होणारी मानदुखी, पाठदुखी किंवा कंबरदुखी"),
      bi("Pain, tingling or numbness spreading to arm or leg", "हात किंवा पायात पसरणारी वेदना, मुंग्या किंवा बधिरता"),
      bi("Weakness in the legs or difficulty walking", "पायांत कमजोरी किंवा चालण्यास त्रास"),
      bi("Loss of control of urine or stools (urgent)", "लघवी किंवा शौचावरील नियंत्रण जाणे (तातडीचे)"),
    ],
    causesTitle: bi("Common causes", "सामान्य कारणे"),
    causes: [
      bi("Disc prolapse", "डिस्क प्रोलॅप्स"),
      bi("Spinal injury after a fall or accident", "पडणे किंवा अपघातानंतर मणक्याची इजा"),
      bi("Spinal TB / infection", "मणक्याचा क्षयरोग / संसर्ग"),
      bi("Tumours of the spine", "मणक्याचे ट्यूमर"),
    ],
    doSteps: [
      bi("After a fall or accident, do not move the person; keep the neck and back straight and call an ambulance.", "पडल्यानंतर किंवा अपघातानंतर रुग्णाला हलवू नका; मान व पाठ सरळ ठेवा आणि रुग्णवाहिका बोलवा."),
      bi("For long-standing pain, avoid heavy lifting and sudden twisting until examined.", "दीर्घकाळ वेदना असल्यास तपासणी होईपर्यंत जड उचलणे व अचानक वाकणे टाळा."),
      bi("Book a consultation and carry old X-ray, MRI and medicine records.", "तपासणीसाठी वेळ घ्या आणि जुने एक्स-रे, एमआरआय व औषधांचे रेकॉर्ड सोबत घ्या."),
      bi("Go to the hospital urgently if leg weakness or loss of bladder / bowel control appears.", "पायात कमजोरी किंवा लघवी / शौच नियंत्रण जाणे सुरू झाल्यास तातडीने रुग्णालयात जा."),
    ],
    doNot: [
      bi("Do not massage or manipulate the spine after an injury.", "इजा झाल्यानंतर मणक्याला मालिश किंवा जोराने हलवणे टाळा."),
      bi("Do not sit the injured person up to 'check' if they can move.", "हालचाल करता येते का हे 'तपासण्यासाठी' जखमी रुग्णाला उठून बसवू नका."),
    ],
    help: [
      bi("MRI of the spine, discs and spinal cord", "मणका, डिस्क व मज्जारज्जूचा एमआरआय"),
      bi("Endoscopic spine surgery", "एन्डोस्कोपिक स्पाईन सर्जरी"),
      bi("Physiotherapy department", "फिजीओथेरपी विभाग"),
    ],
    callWhen: bi("Sudden leg weakness or loss of urine / stool control is an emergency.", "अचानक पायात कमजोरी किंवा लघवी / शौच नियंत्रण जाणे ही आपत्कालीन स्थिती आहे."),
    service: "spine-surgery",
  },
  {
    slug: "epilepsy",
    emergency: false,
    icon: "zap",
    title: bi("Epilepsy & Seizures (Fits)", "एपिलेप्सी व फिट्स (झटके)"),
    nav: bi("Fits (Epilepsy)", "फिट्स (एपिलेप्सी)"),
    tagline: bi("Stay calm, keep them safe, time the seizure.", "शांत राहा, रुग्णाला सुरक्षित ठेवा आणि झटक्याची वेळ मोजा."),
    intro: bi(
      "Epilepsy is a condition in which the brain's electrical activity is disturbed, causing repeated seizures (fits). Seizures can look like jerking movements, staring spells or sudden loss of awareness. Most seizures stop on their own within a few minutes.",
      "एपिलेप्सी हा मेंदूच्या विद्युत क्रियेतील बिघाडामुळे वारंवार झटके (फिट्स) येणारा आजार आहे. झटके हात-पाय झटकणे, एकटक पाहणे किंवा अचानक शुद्ध हरपणे अशा स्वरूपात दिसू शकतात. बहुतेक झटके काही मिनिटांत आपोआप थांबतात."
    ),
    warning: [
      bi("Sudden jerking of the body with loss of awareness", "शुद्ध हरपून अचानक शरीर झटकणे"),
      bi("Staring spells or confusion for a short time", "थोडा वेळ एकटक पाहणे किंवा गोंधळ"),
      bi("Biting the tongue or loss of urine control", "जीभ चावली जाणे किंवा लघवी होणे"),
      bi("Feeling very sleepy or confused after the episode", "झटक्यानंतर खूप गुंगी किंवा गोंधळ"),
    ],
    causesTitle: bi("Possible causes", "संभाव्य कारणे"),
    causes: [
      bi("Previous head injury", "पूर्वी झालेली डोक्याची दुखापत"),
      bi("Stroke or brain infection", "स्ट्रोक किंवा मेंदूचा संसर्ग"),
      bi("Brain tumour", "ब्रेन ट्यूमर"),
      bi("Family history or unknown cause", "अनुवंशिकता किंवा अज्ञात कारण"),
    ],
    doSteps: [
      bi("Stay calm and note the time the seizure started.", "शांत राहा आणि झटका केव्हा सुरू झाला ती वेळ पाहा."),
      bi("Move hard or sharp objects away; place something soft under the head.", "कठीण किंवा टोकदार वस्तू दूर करा; डोक्याखाली मऊ वस्तू ठेवा."),
      bi("Loosen tight clothing around the neck.", "मानेभोवतीचे घट्ट कपडे सैल करा."),
      bi("When the jerking stops, turn the person onto their side and stay until fully awake.", "झटके थांबल्यावर रुग्णाला कुशीवर वळवा आणि तो पूर्ण शुद्धीवर येईपर्यंत जवळ थांबा."),
      bi("Call an ambulance if it lasts more than 5 minutes, repeats, or it is the first seizure.", "झटका ५ मिनिटांपेक्षा जास्त चालला, पुन्हा आला किंवा पहिलाच झटका असल्यास रुग्णवाहिका बोलवा."),
    ],
    doNot: [
      bi("Do not put anything in the mouth.", "तोंडात काहीही घालू नका."),
      bi("Do not hold the person down or give water until fully awake.", "रुग्णाला जबरदस्तीने धरू नका आणि पूर्ण शुद्धीवर येईपर्यंत पाणी देऊ नका."),
      bi("Do not use onion, shoe or other home remedies.", "कांदा, चप्पल हुंगवणे असे घरगुती उपाय करू नका."),
    ],
    help: [
      bi("EEG (brain tracing)", "ईईजी (मेंदूचा आलेख)"),
      bi("1.5 T MRI for epilepsy evaluation", "एपिलेप्सी तपासणीसाठी १.५ टी एमआरआय"),
      bi("Neurosurgical and counselling support", "न्यूरोसर्जिकल तपासणी व समुपदेशन"),
    ],
    callWhen: bi("A seizure longer than 5 minutes, repeated seizures, injury, or trouble breathing needs emergency help.", "५ मिनिटांपेक्षा जास्त झटका, वारंवार झटके, दुखापत किंवा श्वास घेण्यास त्रास असल्यास तातडीची मदत घ्या."),
    service: "diagnostics-rehab",
  },
  {
    slug: "brain-tumour",
    emergency: false,
    icon: "brain",
    title: bi("Brain Tumour", "ब्रेन ट्यूमर (मेंदूतील गाठ)"),
    nav: bi("Brain Tumour", "ब्रेन ट्यूमर"),
    tagline: bi("Early scans, careful planning, modern endoscopic surgery.", "लवकर स्कॅन, काळजीपूर्वक नियोजन, आधुनिक एन्डोस्कोपिक शस्त्रक्रिया."),
    intro: bi(
      "A brain tumour is an abnormal growth in or around the brain. Not every tumour is cancer, and symptoms depend on where it grows. An MRI is usually the first step towards a clear diagnosis and a treatment plan.",
      "ब्रेन ट्यूमर म्हणजे मेंदूत किंवा मेंदूभोवती झालेली असामान्य गाठ. प्रत्येक गाठ कॅन्सर नसते आणि लक्षणे ती कोठे वाढते यावर अवलंबून असतात. स्पष्ट निदान व उपचार योजनेसाठी एमआरआय हा सहसा पहिला टप्पा असतो."
    ),
    warning: [
      bi("Headache that keeps getting worse, often worse in the morning", "वाढत जाणारी डोकेदुखी, विशेषतः सकाळी जास्त"),
      bi("Vomiting without an obvious cause", "स्पष्ट कारणाशिवाय उलट्या"),
      bi("Fits for the first time in adult life", "प्रौढ वयात पहिल्यांदाच फिट्स येणे"),
      bi("Blurred vision, weakness or change in speech or behaviour", "अंधुक दिसणे, कमजोरी, बोलण्यात किंवा वागण्यात बदल"),
    ],
    causesTitle: bi("What to know", "हे लक्षात ठेवा"),
    causes: [
      bi("Many tumours can be treated, especially when found early", "अनेक ट्यूमरवर उपचार शक्य आहेत, विशेषतः लवकर आढळल्यास"),
      bi("MRI with spectroscopy helps plan treatment", "स्पेक्ट्रोस्कोपीसह एमआरआय उपचार नियोजनात मदत करतो"),
      bi("Treatment may be surgery, radiation or medicine", "उपचार शस्त्रक्रिया, रेडिएशन किंवा औषधे असू शकतात"),
    ],
    doSteps: [
      bi("Do not ignore a headache that is new, severe or steadily worsening.", "नवीन, तीव्र किंवा सतत वाढणारी डोकेदुखी दुर्लक्षित करू नका."),
      bi("Book a neurosurgeon consultation and carry all previous scans and reports.", "न्यूरोसर्जनची तपासणी घ्या आणि जुने सर्व स्कॅन व रिपोर्ट सोबत घ्या."),
      bi("Keep a note of symptoms: when they began, how often, what makes them worse.", "लक्षणांची नोंद ठेवा: केव्हा सुरू झाली, किती वेळा, कशाने वाढतात."),
      bi("Discuss all treatment options and risks with the doctor before deciding.", "निर्णय घेण्यापूर्वी डॉक्टरांशी सर्व उपचार पर्याय व जोखमींबद्दल चर्चा करा."),
    ],
    doNot: [
      bi("Do not rely on unproven remedies or delay scanning.", "अप्रमाणित उपायांवर अवलंबून राहू नका किंवा स्कॅन लांबवू नका."),
    ],
    help: [
      bi("1.5 T MRI with spectroscopy, BOLD fMRI and fibre tractography", "स्पेक्ट्रोस्कोपी, बोल्ड एफएमआरआय व फायबर ट्रॅक्टोग्राफीसह १.५ टी एमआरआय"),
      bi("Endoscopic brain tumour surgery", "एन्डोस्कोपिक ब्रेन ट्यूमर सर्जरी"),
      bi("ICU care after surgery and counselling", "शस्त्रक्रियेनंतर आयसीयू देखभाल व समुपदेशन"),
    ],
    callWhen: bi("Seek urgent care for sudden severe headache, repeated vomiting with drowsiness, or a first fit.", "अचानक तीव्र डोकेदुखी, गुंगीसह वारंवार उलट्या किंवा पहिला झटका आल्यास तातडीने उपचार घ्या."),
    service: "brain-tumour-surgery",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
