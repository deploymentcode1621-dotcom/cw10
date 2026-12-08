import { bi, type Bi } from "./bi";

/**
 * In-depth content for each service page: symptoms, when to come to emergency, tests,
 * treatment options, recovery and FAQs.
 *
 * ⚠ REVIEW REQUIRED BEFORE LAUNCH
 *   - Medical content: general patient information written for this website. A doctor at the hospital
 *     must read and approve every line, then add their name and the date in src/data/review.ts.
 *   - Marathi text: must be checked by a fluent Marathi speaker (ideally medically trained).
 *   - Nothing here claims a specific procedure beyond what the hospital brochure lists.
 */

export type SectionKey = "symptoms" | "emergency" | "tests" | "treatment" | "recovery";

export interface ServiceSection {
  key: SectionKey;
  title: Bi;
  items: Bi[];
}

export interface ServiceDetail {
  sections: ServiceSection[];
  faqs: { q: Bi; a: Bi }[];
}

const T = {
  symptoms: bi("Symptoms and signs", "लक्षणे व चिन्हे"),
  when: bi("When is it needed?", "ही सेवा केव्हा लागते?"),
  emergency: bi("Come to emergency immediately if", "तात्काळ आपत्कालीन विभागात या, जर"),
  tests: bi("Tests and diagnosis", "तपासण्या व निदान"),
  treatment: bi("Treatment options", "उपचार पर्याय"),
  recovery: bi("Recovery and follow-up", "बरे होणे व पुढील तपासणी"),
  prepare: bi("How to prepare", "तयारी कशी करावी"),
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "stroke-care": {
    sections: [
      {
        key: "symptoms",
        title: T.symptoms,
        items: [
          bi("Sudden weakness or numbness of the face, arm or leg, usually on one side", "चेहरा, हात किंवा पायात अचानक कमजोरी किंवा बधिरपणा, सहसा एका बाजूला"),
          bi("Sudden difficulty speaking, slurred speech or trouble understanding", "अचानक बोलण्यात अडचण, अस्पष्ट बोलणे किंवा समजण्यात अडचण"),
          bi("Sudden loss or blurring of vision in one or both eyes", "एका किंवा दोन्ही डोळ्यांनी अचानक दिसणे कमी होणे किंवा अंधुक दिसणे"),
          bi("Sudden loss of balance, dizziness or difficulty walking", "अचानक तोल जाणे, चक्कर येणे किंवा चालण्यात अडचण"),
          bi("Sudden, very severe headache with no known cause", "कोणत्याही कारणाशिवाय अचानक अतिशय तीव्र डोकेदुखी"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("Any of the signs above start suddenly — even if they improve after a few minutes", "वरीलपैकी कोणतेही लक्षण अचानक सुरू झाले — काही मिनिटांत कमी झाले तरीही"),
          bi("The person becomes drowsy, confused or unconscious", "रुग्ण गुंगीत जातो, गोंधळलेला दिसतो किंवा बेशुद्ध होतो"),
          bi("There is a fit (seizure) or vomiting along with the weakness", "कमजोरीसोबत फिट (झटका) किंवा उलटी होते"),
          bi("Note the time the symptoms began and tell the doctor — it guides treatment", "लक्षणे केव्हा सुरू झाली ती वेळ लिहून ठेवा व डॉक्टरांना सांगा — उपचार ठरवण्यासाठी ती महत्त्वाची असते"),
        ],
      },
      {
        key: "tests",
        title: T.tests,
        items: [
          bi("CT scan of the brain to check for bleeding", "मेंदूतील रक्तस्राव तपासण्यासाठी मेंदूचे सीटी स्कॅन"),
          bi("1.5 T MRI to detect an early stroke and see the affected area", "स्ट्रोकचे लवकर निदान व प्रभावित भाग पाहण्यासाठी १.५ टी एमआरआय"),
          bi("Blood tests, ECG and blood-sugar check", "रक्त तपासण्या, ईसीजी व रक्तातील साखरेची तपासणी"),
          bi("DSA (angiography) in the Cath Lab when the blood vessels need a closer look", "रक्तवाहिन्या अधिक बारकाईने पाहण्याची गरज असल्यास कॅथ लॅबमध्ये डीएसए (अँजिओग्राफी)"),
        ],
      },
      {
        key: "treatment",
        title: T.treatment,
        items: [
          bi("Treatment depends on whether the stroke is from a clot or a bleed, and on the time since it began", "उपचार हा स्ट्रोक गुठळीमुळे आहे की रक्तस्रावामुळे, आणि तो सुरू होऊन किती वेळ झाला यावर अवलंबून असतो"),
          bi("Medicines to manage clots, blood pressure, sugar and brain swelling, as decided by the treating doctor", "उपचार करणाऱ्या डॉक्टरांच्या निर्णयानुसार गुठळी, रक्तदाब, साखर व मेंदूची सूज नियंत्रित करणारी औषधे"),
          bi("Neurosurgery for certain brain bleeds", "मेंदूतील काही प्रकारच्या रक्तस्रावासाठी न्यूरोसर्जरी"),
          bi("Close monitoring in the ICU when needed", "गरज असल्यास आयसीयूमध्ये सतत देखरेख"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("Physiotherapy starts early to help movement, balance and walking", "हालचाल, तोल व चालणे सुधारण्यासाठी फिजीओथेरपी लवकर सुरू केली जाते"),
          bi("Counselling support for the patient and the family", "रुग्ण व कुटुंबासाठी समुपदेशन"),
          bi("Control of blood pressure, sugar and cholesterol to lower the risk of another stroke", "पुन्हा स्ट्रोक होण्याचा धोका कमी करण्यासाठी रक्तदाब, साखर व कोलेस्टेरॉल नियंत्रण"),
          bi("Regular follow-up visits as advised by the doctor", "डॉक्टरांच्या सल्ल्यानुसार नियमित फॉलो-अप तपासणी"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Should we wait to see if stroke symptoms go away?", "स्ट्रोकची लक्षणे आपोआप जातात का, हे पाहण्यासाठी थांबावे का?"),
        a: bi("No. Call the stroke helpline or come to emergency straight away. Symptoms that pass quickly can be a warning of a bigger stroke.", "नाही. लगेच स्ट्रोक हेल्पलाइनवर फोन करा किंवा आपत्कालीन विभागात या. लवकर कमी होणारी लक्षणे मोठ्या स्ट्रोकची पूर्वसूचना असू शकतात."),
      },
      {
        q: bi("Is CT or MRI done at the centre itself?", "सीटी किंवा एमआरआय केंद्रातच होते का?"),
        a: bi("Yes. A high-speed Siemens CT and a 1.5 T Siemens MRI are in the same building, so the patient does not have to be moved elsewhere for scans.", "होय. हाय-स्पीड सिमेन्स सीटी व १.५ टी सिमेन्स एमआरआय एकाच इमारतीत आहेत, त्यामुळे स्कॅनसाठी रुग्णाला इतरत्र न्यावे लागत नाही."),
      },
      {
        q: bi("Can paralysis after a stroke improve?", "स्ट्रोकनंतरचा लकवा सुधारू शकतो का?"),
        a: bi("Many patients regain some or much of their movement with early treatment and regular physiotherapy. How much depends on the size and site of the stroke; the doctor will explain this for each patient.", "लवकर उपचार व नियमित फिजीओथेरपीमुळे अनेक रुग्णांची हालचाल काही प्रमाणात किंवा बऱ्याच प्रमाणात परत येते. हे स्ट्रोकचा आकार व जागा यावर अवलंबून असते; डॉक्टर प्रत्येक रुग्णासाठी हे समजावून सांगतील."),
      },
      {
        q: bi("What should we bring when coming for a stroke?", "स्ट्रोकसाठी येताना काय आणावे?"),
        a: bi("The time the symptoms started, a list of current medicines (especially blood thinners), any old reports, and a family member who knows the history.", "लक्षणे सुरू झाल्याची वेळ, सध्याच्या औषधांची यादी (विशेषतः रक्त पातळ करणारी औषधे), जुने रिपोर्ट आणि रुग्णाची माहिती असलेला कुटुंबातील सदस्य."),
      },
      {
        q: bi("Can a stroke be prevented?", "स्ट्रोक टाळता येतो का?"),
        a: bi("The risk can be lowered by controlling blood pressure, diabetes and cholesterol, stopping smoking and tobacco, staying active and taking prescribed medicines regularly.", "रक्तदाब, मधुमेह व कोलेस्टेरॉल नियंत्रणात ठेवणे, धूम्रपान व तंबाखू सोडणे, सक्रिय राहणे आणि दिलेली औषधे नियमित घेणे यामुळे धोका कमी होतो."),
      },
    ],
  },

  "head-injury-trauma": {
    sections: [
      {
        key: "symptoms",
        title: T.symptoms,
        items: [
          bi("Headache that gets worse, or repeated vomiting", "वाढत जाणारी डोकेदुखी किंवा वारंवार उलट्या"),
          bi("Drowsiness, confusion or unusual behaviour", "गुंगी, गोंधळ किंवा असामान्य वागणे"),
          bi("Bleeding or clear fluid from the nose or ears", "नाक किंवा कानातून रक्त किंवा पाण्यासारखा स्राव"),
          bi("Weakness, numbness or a fit after the injury", "दुखापतीनंतर कमजोरी, बधिरपणा किंवा फिट"),
          bi("Neck or back pain after a fall or road accident", "पडल्यानंतर किंवा रस्ते अपघातानंतर मान किंवा पाठदुखी"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("The person lost consciousness, even briefly", "रुग्ण थोड्या वेळासाठी जरी बेशुद्ध झाला असेल"),
          bi("Any of the symptoms above appear in the hours or days after the injury", "दुखापतीनंतर काही तासांत किंवा दिवसांत वरीलपैकी कोणतेही लक्षण दिसले"),
          bi("The injured person is elderly or takes blood-thinning medicines", "जखमी व्यक्ती वयस्कर आहे किंवा रक्त पातळ करणारी औषधे घेते"),
          bi("Do not move the neck if a spine injury is possible — call the 24-hour ambulance", "मणक्याला इजा झाली असण्याची शक्यता असल्यास मान हलवू नका — २४ तास रुग्णवाहिकेला फोन करा"),
        ],
      },
      {
        key: "tests",
        title: T.tests,
        items: [
          bi("CT scan of the head to look for bleeding (extradural, subdural, intracerebral)", "रक्तस्राव (एक्स्ट्रा-ड्युरल, सबड्युरल, इंट्रासेरेब्रल) तपासण्यासाठी डोक्याचे सीटी स्कॅन"),
          bi("CT for skull and spine fractures, and 3D-CT for face and joint fractures", "कवटी व मणक्याच्या फ्रॅक्चरसाठी सीटी, आणि चेहरा व सांध्यांच्या फ्रॅक्चरसाठी ३डी-सीटी"),
          bi("MRI when the spinal cord or soft tissues need to be seen", "मज्जारज्जू किंवा मऊ ऊती पाहण्याची गरज असल्यास एमआरआय"),
          bi("Neurological examination by the neurosurgeon", "न्यूरोसर्जनकडून मेंदू व नसांची तपासणी"),
        ],
      },
      {
        key: "treatment",
        title: T.treatment,
        items: [
          bi("Immediate stabilisation on arrival: breathing, blood pressure and bleeding control", "आल्याबरोबर रुग्णाला स्थिर करणे: श्वास, रक्तदाब व रक्तस्राव नियंत्रण"),
          bi("Observation and medicines for mild injuries", "सौम्य इजेसाठी देखरेख व औषधे"),
          bi("Neurosurgery when a blood clot presses on the brain or the spine is unstable", "रक्ताची गुठळी मेंदूवर दाब देत असल्यास किंवा मणका अस्थिर असल्यास न्यूरोसर्जरी"),
          bi("ICU care with ventilator support when needed", "गरज असल्यास व्हेंटीलेटरसह आयसीयू देखभाल"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("Physiotherapy to rebuild strength and movement", "ताकद व हालचाल परत मिळवण्यासाठी फिजीओथेरपी"),
          bi("Watch for late warning signs at home and return if they appear", "घरी उशिरा दिसणाऱ्या धोक्याच्या लक्षणांकडे लक्ष द्या व ती दिसल्यास परत या"),
          bi("Follow-up visits and repeat scans if the doctor advises", "डॉक्टरांच्या सल्ल्यानुसार फॉलो-अप तपासणी व पुन्हा स्कॅन"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Is a CT scan needed after every head injury?", "प्रत्येक हेड इंजुरीनंतर सीटी स्कॅन आवश्यक आहे का?"),
        a: bi("Not always. The doctor decides after examining the patient. A scan is usually advised after loss of consciousness, vomiting, drowsiness, a fit, or in elderly patients and those on blood thinners.", "नेहमी नाही. तपासणीनंतर डॉक्टर ठरवतात. बेशुद्ध होणे, उलटी, गुंगी, फिट, तसेच वयस्कर रुग्ण व रक्त पातळ करणारी औषधे घेणाऱ्यांना सहसा स्कॅनचा सल्ला दिला जातो."),
      },
      {
        q: bi("Is the accident department open at night?", "अपघात विभाग रात्री सुरू असतो का?"),
        a: bi("Yes. Emergency care and the ambulance service run 24 hours a day. Call 02382-225611.", "होय. आपत्कालीन सेवा व रुग्णवाहिका २४ तास सुरू असते. ०२३८२-२२५६११ वर फोन करा."),
      },
      {
        q: bi("Can symptoms appear days after a head injury?", "हेड इंजुरीनंतर काही दिवसांनी लक्षणे दिसू शकतात का?"),
        a: bi("Yes, especially in older people. Increasing headache, vomiting, confusion or weakness in the days after an injury needs an urgent check.", "होय, विशेषतः वयस्करांमध्ये. दुखापतीनंतरच्या दिवसांत वाढणारी डोकेदुखी, उलटी, गोंधळ किंवा कमजोरी असल्यास तातडीने तपासणी आवश्यक आहे."),
      },
      {
        q: bi("Is cashless insurance available for accident cases?", "अपघाताच्या केसेससाठी कॅशलेस इन्शूरन्स उपलब्ध आहे का?"),
        a: bi("The centre offers a cashless insurance facility. Please call the front desk with your policy details to confirm.", "केंद्रात कॅशलेस इन्शूरन्सची सुविधा आहे. निश्चितीसाठी पॉलिसीच्या तपशिलासह रिसेप्शनला फोन करा."),
      },
    ],
  },

  "brain-tumour-surgery": {
    sections: [
      {
        key: "symptoms",
        title: T.symptoms,
        items: [
          bi("Headaches that are new, frequent or worse in the morning", "नवीन, वारंवार होणारी किंवा सकाळी जास्त असणारी डोकेदुखी"),
          bi("Fits (seizures) for the first time in an adult", "प्रौढ वयात पहिल्यांदाच फिट येणे"),
          bi("Gradual weakness of one side, or changes in vision, hearing or speech", "एका बाजूला हळूहळू वाढणारी कमजोरी, किंवा दृष्टी, श्रवण किंवा बोलण्यात बदल"),
          bi("Changes in memory, behaviour or personality", "स्मरणशक्ती, वागणे किंवा स्वभावात बदल"),
          bi("Persistent nausea or vomiting, or balance problems", "सतत मळमळ किंवा उलटी, किंवा तोल जाण्याच्या तक्रारी"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("There is a fit, sudden severe headache or sudden drowsiness", "फिट, अचानक तीव्र डोकेदुखी किंवा अचानक गुंगी येते"),
          bi("Weakness or vision loss gets worse quickly", "कमजोरी किंवा दृष्टी कमी होणे झपाट्याने वाढते"),
          bi("Vomiting does not stop", "उलट्या थांबत नाहीत"),
        ],
      },
      {
        key: "tests",
        title: T.tests,
        items: [
          bi("1.5 T MRI with contrast to show the size and position of the tumour", "ट्यूमरचा आकार व जागा पाहण्यासाठी कॉन्ट्रास्टसह १.५ टी एमआरआय"),
          bi("MR spectroscopy, BOLD fMRI and fibre tractography to plan surgery safely", "शस्त्रक्रिया सुरक्षितपणे आखण्यासाठी एमआर स्पेक्ट्रोस्कोपी, बोल्ड एफएमआरआय व फायबर ट्रॅक्टोग्राफी"),
          bi("CT scan and blood tests before surgery", "शस्त्रक्रियेपूर्वी सीटी स्कॅन व रक्त तपासण्या"),
          bi("Biopsy of the removed tissue to know the exact type", "नेमका प्रकार समजण्यासाठी काढलेल्या ऊतीची बायोप्सी"),
        ],
      },
      {
        key: "treatment",
        title: T.treatment,
        items: [
          bi("Endoscopic brain tumour surgery when suitable for the tumour's site and type", "ट्यूमरची जागा व प्रकार योग्य असल्यास एन्डोस्कोपिक ब्रेन ट्यूमर शस्त्रक्रिया"),
          bi("Open (microscopic) surgery for other tumours, as decided by the neurosurgeon", "इतर ट्यूमरसाठी न्यूरोसर्जनच्या निर्णयानुसार ओपन (मायक्रोस्कोपिक) शस्त्रक्रिया"),
          bi("Medicines to control swelling and fits", "सूज व फिट नियंत्रित करणारी औषधे"),
          bi("Referral for radiotherapy or chemotherapy when the report needs it", "अहवालानुसार गरज असल्यास रेडिओथेरपी किंवा केमोथेरपीसाठी संदर्भ"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("Neuro-ICU monitoring after surgery", "शस्त्रक्रियेनंतर न्यूरो-आयसीयूमध्ये देखरेख"),
          bi("Physiotherapy and counselling during recovery", "बरे होताना फिजीओथेरपी व समुपदेशन"),
          bi("Follow-up MRI scans at intervals the doctor advises", "डॉक्टरांच्या सल्ल्यानुसार ठराविक काळाने फॉलो-अप एमआरआय"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Are all brain tumours cancer?", "सर्व ब्रेन ट्यूमर कॅन्सर असतात का?"),
        a: bi("No. Many brain tumours are benign (not cancer). The exact type is known only after imaging and a biopsy report.", "नाही. अनेक ब्रेन ट्यूमर सौम्य (कॅन्सर नसलेले) असतात. नेमका प्रकार इमेजिंग व बायोप्सी अहवालानंतरच कळतो."),
      },
      {
        q: bi("What is endoscopic brain tumour surgery?", "एन्डोस्कोपिक ब्रेन ट्यूमर शस्त्रक्रिया म्हणजे काय?"),
        a: bi("The surgeon uses a thin camera (endoscope) to reach the tumour through a small opening. It is suitable only for certain tumours; the neurosurgeon will advise after seeing the MRI.", "शल्यचिकित्सक लहान छिद्रातून पातळ कॅमेऱ्याच्या (एन्डोस्कोप) साहाय्याने ट्यूमरपर्यंत पोहोचतात. हे फक्त काही प्रकारच्या ट्यूमरसाठी योग्य असते; एमआरआय पाहून न्यूरोसर्जन सल्ला देतील."),
      },
      {
        q: bi("How long is the hospital stay after brain surgery?", "ब्रेन सर्जरीनंतर किती दिवस रुग्णालयात राहावे लागते?"),
        a: bi("It depends on the type of surgery and the patient's condition. The neurosurgeon will give an estimate before the operation.", "हे शस्त्रक्रियेचा प्रकार व रुग्णाच्या स्थितीवर अवलंबून असते. शस्त्रक्रियेपूर्वी न्यूरोसर्जन अंदाज सांगतील."),
      },
      {
        q: bi("Can I bring MRI films done elsewhere for an opinion?", "इतरत्र केलेल्या एमआरआय फिल्म्स सल्ल्यासाठी आणू शकतो का?"),
        a: bi("Yes. Bring all previous films, CDs and reports to the consultation.", "होय. सर्व जुन्या फिल्म्स, सीडी व रिपोर्ट तपासणीसाठी सोबत आणा."),
      },
    ],
  },

  "spine-surgery": {
    sections: [
      {
        key: "symptoms",
        title: T.symptoms,
        items: [
          bi("Neck or back pain that spreads into the arm or leg", "हात किंवा पायापर्यंत पसरणारी मान किंवा पाठदुखी"),
          bi("Tingling, numbness or weakness in the hands or legs", "हात किंवा पायांत मुंग्या, बधिरपणा किंवा कमजोरी"),
          bi("Pain that gets worse on walking and eases on sitting", "चालताना वाढणारी व बसल्यावर कमी होणारी वेदना"),
          bi("Back pain with fever or weight loss", "ताप किंवा वजन घटण्यासह पाठदुखी"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("New loss of control of urine or stools", "लघवी किंवा शौचावरील नियंत्रण नव्याने जाणे"),
          bi("Numbness around the private parts or inner thighs", "गुप्तांगाभोवती किंवा मांड्यांच्या आतल्या बाजूला बधिरपणा"),
          bi("Weakness of the legs that is getting worse quickly", "पायांतील कमजोरी झपाट्याने वाढणे"),
          bi("Back or neck pain after a fall or accident", "पडल्यानंतर किंवा अपघातानंतर पाठ किंवा मानदुखी"),
        ],
      },
      {
        key: "tests",
        title: T.tests,
        items: [
          bi("MRI of the spine to see discs, nerves and the spinal cord", "डिस्क, नसा व मज्जारज्जू पाहण्यासाठी मणक्याचा एमआरआय"),
          bi("CT scan for fractures and bone detail", "फ्रॅक्चर व हाडांच्या तपशिलासाठी सीटी स्कॅन"),
          bi("EMG / nerve conduction test to check nerve damage", "नसांची इजा तपासण्यासाठी ईएमजी / नर्व्ह कंडक्शन चाचणी"),
          bi("Blood tests when infection (such as spinal TB) is suspected", "संसर्गाचा (उदा. मणक्याचा क्षयरोग) संशय असल्यास रक्त तपासण्या"),
        ],
      },
      {
        key: "treatment",
        title: T.treatment,
        items: [
          bi("Most back pain improves with medicines, rest and physiotherapy", "बहुतेक पाठदुखी औषधे, विश्रांती व फिजीओथेरपीने सुधारते"),
          bi("Endoscopic spine surgery for selected disc and nerve problems", "निवडक डिस्क व नसांच्या समस्यांसाठी एन्डोस्कोपिक स्पाईन शस्त्रक्रिया"),
          bi("Surgery for spinal injury, tumour or infection when needed", "गरज असल्यास मणक्याची इजा, ट्यूमर किंवा संसर्गासाठी शस्त्रक्रिया"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("Guided physiotherapy in the centre's physiotherapy department", "केंद्रातील फिजीओथेरपी विभागात मार्गदर्शित फिजीओथेरपी"),
          bi("Advice on posture, lifting and return to work", "बसण्याची पद्धत, वजन उचलणे व कामावर परत जाण्याबाबत सल्ला"),
          bi("Follow-up visits to check healing", "बरे होत आहे का हे पाहण्यासाठी फॉलो-अप तपासणी"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Does every slipped disc need surgery?", "प्रत्येक स्लिप डिस्कसाठी शस्त्रक्रिया लागते का?"),
        a: bi("No. Most disc problems settle with medicines and physiotherapy. Surgery is considered when pain does not improve, or there is weakness or loss of bladder control.", "नाही. बहुतेक डिस्कच्या समस्या औषधे व फिजीओथेरपीने बऱ्या होतात. वेदना कमी न झाल्यास, कमजोरी असल्यास किंवा लघवीवरील नियंत्रण गेल्यास शस्त्रक्रियेचा विचार केला जातो."),
      },
      {
        q: bi("What is endoscopic spine surgery?", "एन्डोस्कोपिक स्पाईन शस्त्रक्रिया म्हणजे काय?"),
        a: bi("Surgery through a small cut using a thin camera. It is suitable only for some conditions; the neurosurgeon decides after examining the patient and the MRI.", "पातळ कॅमेऱ्याच्या साहाय्याने लहान छेदातून केलेली शस्त्रक्रिया. ही फक्त काही आजारांसाठी योग्य असते; रुग्ण व एमआरआय तपासल्यानंतर न्यूरोसर्जन निर्णय घेतात."),
      },
      {
        q: bi("When should back pain be shown to a doctor?", "पाठदुखी डॉक्टरांना केव्हा दाखवावी?"),
        a: bi("If it lasts more than a few weeks, spreads to the leg, comes with numbness or weakness, or follows a fall or accident.", "ती काही आठवड्यांपेक्षा जास्त राहिल्यास, पायापर्यंत पसरल्यास, बधिरपणा किंवा कमजोरीसोबत असल्यास, किंवा पडल्यानंतर / अपघातानंतर सुरू झाल्यास."),
      },
      {
        q: bi("Is physiotherapy available at the centre?", "केंद्रात फिजीओथेरपी उपलब्ध आहे का?"),
        a: bi("Yes. The centre has a separate physiotherapy department.", "होय. केंद्रात स्वतंत्र फिजीओथेरपी विभाग आहे."),
      },
    ],
  },

  "cath-lab-dsa": {
    sections: [
      {
        key: "symptoms",
        title: T.when,
        items: [
          bi("To look for blockages or narrowing in the arteries that supply the brain", "मेंदूला रक्तपुरवठा करणाऱ्या धमन्यांतील अडथळे किंवा अरुंदपणा तपासण्यासाठी"),
          bi("To study an aneurysm (weak, ballooned vessel) or AV malformation", "अन्युरिझम (कमकुवत, फुगलेली रक्तवाहिनी) किंवा एव्ही मॅलफॉर्मेशन तपासण्यासाठी"),
          bi("Cardiac angiography to check the heart's arteries", "हृदयाच्या धमन्या तपासण्यासाठी कार्डियाक अँजिओग्राफी"),
          bi("Blockages in the neck (carotid), lungs, kidneys or limbs", "मान (कॅरोटिड), फुफ्फुस, मूत्रपिंड किंवा हात-पायांतील अडथळे"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("Stroke signs start suddenly", "स्ट्रोकची लक्षणे अचानक सुरू होतात"),
          bi("Sudden, worst-ever headache (possible bleed from an aneurysm)", "अचानक, आयुष्यातील सर्वात तीव्र डोकेदुखी (अन्युरिझममधून रक्तस्रावाची शक्यता)"),
          bi("Chest pain, breathlessness or a suddenly cold, painful limb", "छातीत दुखणे, धाप लागणे किंवा अचानक थंड, दुखणारा हात किंवा पाय"),
        ],
      },
      {
        key: "tests",
        title: T.prepare,
        items: [
          bi("Blood tests, including kidney function, before the procedure", "प्रक्रियेपूर्वी मूत्रपिंड कार्यासह रक्त तपासण्या"),
          bi("Tell the team about allergies (especially to contrast dye) and blood-thinning medicines", "ॲलर्जी (विशेषतः कॉन्ट्रास्ट डायची) व रक्त पातळ करणाऱ्या औषधांबद्दल टीमला सांगा"),
          bi("Fasting instructions will be given before the procedure", "प्रक्रियेपूर्वी उपाशी राहण्याच्या सूचना दिल्या जातील"),
        ],
      },
      {
        key: "treatment",
        title: T.treatment,
        items: [
          bi("DSA gives clear pictures of blood vessels using a thin tube and contrast dye", "पातळ नळी व कॉन्ट्रास्ट डायच्या साहाय्याने डीएसए रक्तवाहिन्यांची स्पष्ट चित्रे देते"),
          bi("Many vessel problems can be treated in the same session, as decided by the specialist", "तज्ञांच्या निर्णयानुसार रक्तवाहिन्यांच्या अनेक समस्यांवर त्याच वेळी उपचार करता येतात"),
          bi("Performed on the Philips Azurion 5M20 system", "फिलिप्स अझुरियन ५एम२० प्रणालीवर केली जाते"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("Rest for a few hours after the procedure while the puncture site is watched", "प्रक्रियेनंतर काही तास विश्रांती; त्या वेळी छिद्राच्या जागेवर लक्ष ठेवले जाते"),
          bi("Drink fluids as advised to help clear the dye", "डाय बाहेर टाकण्यासाठी सल्ल्यानुसार पाणी प्या"),
          bi("Report swelling, bleeding or pain at the puncture site", "छिद्राच्या जागी सूज, रक्तस्राव किंवा वेदना झाल्यास कळवा"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("What is DSA?", "डीएसए म्हणजे काय?"),
        a: bi("Digital Subtraction Angiography: an X-ray study of blood vessels using contrast dye, which shows blockages, aneurysms and malformations clearly.", "डिजिटल सबट्रॅक्शन अँजिओग्राफी: कॉन्ट्रास्ट डायच्या साहाय्याने रक्तवाहिन्यांची एक्स-रे तपासणी, ज्यात अडथळे, अन्युरिझम व मॅलफॉर्मेशन स्पष्ट दिसतात."),
      },
      {
        q: bi("Is angiography painful?", "अँजिओग्राफी वेदनादायक असते का?"),
        a: bi("It is usually done under local anaesthesia at the puncture site. Most patients feel only mild discomfort or warmth when the dye is injected.", "ती सहसा छिद्राच्या जागी स्थानिक भूल देऊन केली जाते. डाय दिला जातो तेव्हा बहुतेक रुग्णांना फक्त थोडी अस्वस्थता किंवा उष्णता जाणवते."),
      },
      {
        q: bi("Does the patient need to stay overnight?", "रुग्णाला रात्री थांबावे लागते का?"),
        a: bi("It depends on the procedure. Many diagnostic studies need only a few hours; treatments may need a longer stay. The team will tell you in advance.", "हे प्रक्रियेवर अवलंबून असते. अनेक निदान तपासण्यांसाठी फक्त काही तास लागतात; उपचारांसाठी जास्त काळ राहावे लागू शकते. टीम आधीच कळवेल."),
      },
      {
        q: bi("Which machine is used?", "कोणते मशीन वापरले जाते?"),
        a: bi("The Cath Lab uses a Philips Azurion 5M20 system.", "कॅथ लॅबमध्ये फिलिप्स अझुरियन ५एम२० प्रणाली वापरली जाते."),
      },
    ],
  },

  "mri-ct-imaging": {
    sections: [
      {
        key: "symptoms",
        title: T.when,
        items: [
          bi("Stroke, head injury, fits, severe headache or facial palsy", "स्ट्रोक, हेड इंजुरी, फिट, तीव्र डोकेदुखी किंवा फेशियल पाल्सी"),
          bi("Back or neck pain with nerve symptoms", "नसांच्या लक्षणांसह पाठ किंवा मानदुखी"),
          bi("Joint injuries: ligament tear, cartilage damage, arthritis", "सांध्यांच्या दुखापती: लिगामेंट टीअर, कार्टिलेजची झीज, संधिवात"),
          bi("Chest (HRCT), sinus (CT-PNS) and face or bone fractures (3D-CT)", "छाती (एचआरसीटी), सायनस (सीटी-पीएनएस) व चेहरा किंवा हाडांचे फ्रॅक्चर (३डी-सीटी)"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("A stroke or head injury is suspected — emergency scans are done round the clock", "स्ट्रोक किंवा हेड इंजुरीचा संशय असल्यास — आपत्कालीन स्कॅन २४ तास केले जातात"),
          bi("Call 02382-225611 before coming if possible, so the team is ready", "शक्य असल्यास येण्यापूर्वी ०२३८२-२२५६११ वर फोन करा, म्हणजे टीम तयार राहील"),
        ],
      },
      {
        key: "tests",
        title: T.prepare,
        items: [
          bi("Bring the doctor's referral and any previous scans and reports", "डॉक्टरांची चिठ्ठी व जुने स्कॅन आणि रिपोर्ट सोबत आणा"),
          bi("Tell the staff about a pacemaker, metal implants, clips or pregnancy before an MRI", "एमआरआयपूर्वी पेसमेकर, धातूचे इम्प्लांट, क्लिप किंवा गर्भधारणेबद्दल कर्मचाऱ्यांना सांगा"),
          bi("Remove metal objects such as jewellery, keys and hair clips", "दागिने, चाव्या, हेअर क्लिप यांसारख्या धातूच्या वस्तू काढा"),
          bi("Fasting may be needed for contrast scans — the desk will advise", "कॉन्ट्रास्ट स्कॅनसाठी उपाशी राहावे लागू शकते — रिसेप्शन सांगेल"),
        ],
      },
      {
        key: "treatment",
        title: bi("Scanners and studies available", "उपलब्ध स्कॅनर व तपासण्या"),
        items: [
          bi("Siemens MAGNETOM Sempra 1.5 T MRI (Germany)", "सिमेन्स मॅग्नेटोम सेम्प्रा १.५ टी एमआरआय (जर्मनी)"),
          bi("MR spectroscopy, CSF flow study, BOLD fMRI, fibre tractography", "एमआर स्पेक्ट्रोस्कोपी, सीएसएफ फ्लो स्टडी, बोल्ड एफएमआरआय, फायबर ट्रॅक्टोग्राफी"),
          bi("Siemens SOMATOM high-speed multislice CT (Germany)", "सिमेन्स सोमाटोम हाय-स्पीड मल्टीस्लाईस सीटी (जर्मनी)"),
          bi("Sonography and 2D Echo", "सोनोग्राफी व 2D Echo"),
        ],
      },
      {
        key: "recovery",
        title: bi("After the scan", "स्कॅननंतर"),
        items: [
          bi("Most patients go home right after a routine scan", "नियमित स्कॅननंतर बहुतेक रुग्ण लगेच घरी जाऊ शकतात"),
          bi("The radiologist's report is shared with your treating doctor", "रेडिओलॉजिस्टचा अहवाल आपल्या उपचार करणाऱ्या डॉक्टरांना दिला जातो"),
          bi("Drink water after a contrast scan unless told otherwise", "कॉन्ट्रास्ट स्कॅननंतर, वेगळी सूचना नसल्यास, पाणी प्या"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("What is the difference between MRI and CT?", "एमआरआय व सीटीमध्ये काय फरक आहे?"),
        a: bi("CT uses X-rays and is very fast, which helps in head injury and bleeding. MRI uses a magnetic field, no X-rays, and shows the brain, spine, nerves and joints in more detail.", "सीटीमध्ये एक्स-रे वापरले जातात व ते खूप जलद असते, त्यामुळे हेड इंजुरी व रक्तस्रावात उपयोगी ठरते. एमआरआयमध्ये एक्स-रे नसून चुंबकीय क्षेत्र वापरले जाते आणि मेंदू, मणका, नसा व सांधे अधिक सविस्तर दिसतात."),
      },
      {
        q: bi("How long does an MRI take?", "एमआरआयला किती वेळ लागतो?"),
        a: bi("Usually between 15 and 45 minutes, depending on the body part and the study.", "शरीराचा भाग व तपासणीनुसार साधारण १५ ते ४५ मिनिटे."),
      },
      {
        q: bi("Is an MRI safe?", "एमआरआय सुरक्षित आहे का?"),
        a: bi("Yes, for most people. It does not use radiation. Tell the staff in advance about pacemakers, metal implants or pregnancy.", "होय, बहुतेक लोकांसाठी. यात किरणोत्सर्ग वापरला जात नाही. पेसमेकर, धातूचे इम्प्लांट किंवा गर्भधारणेबद्दल आधीच कर्मचाऱ्यांना सांगा."),
      },
      {
        q: bi("Do I need an appointment for a scan?", "स्कॅनसाठी अपॉइंटमेंट लागते का?"),
        a: bi("For routine scans, please call or WhatsApp to book a time. Emergency scans do not need an appointment.", "नियमित स्कॅनसाठी फोन किंवा व्हॉट्सॲपद्वारे वेळ घ्या. आपत्कालीन स्कॅनसाठी अपॉइंटमेंटची गरज नाही."),
      },
    ],
  },

  "neuro-icu": {
    sections: [
      {
        key: "symptoms",
        title: T.when,
        items: [
          bi("Severe head injury or a major accident", "गंभीर हेड इंजुरी किंवा मोठा अपघात"),
          bi("Major stroke or brain bleed", "मोठा स्ट्रोक किंवा मेंदूतील रक्तस्राव"),
          bi("Care after brain or spine surgery", "ब्रेन किंवा स्पाईन शस्त्रक्रियेनंतरची देखभाल"),
          bi("Breathing difficulty needing ventilator support, or repeated fits", "व्हेंटीलेटरची गरज असलेला श्वसनाचा त्रास, किंवा वारंवार फिट"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("The patient is unconscious or very drowsy", "रुग्ण बेशुद्ध आहे किंवा खूप गुंगीत आहे"),
          bi("Breathing is difficult or noisy", "श्वास घेण्यास त्रास होतो किंवा आवाज येतो"),
          bi("A fit does not stop within a few minutes", "फिट काही मिनिटांत थांबत नाही"),
        ],
      },
      {
        key: "tests",
        title: bi("Monitoring in the ICU", "आयसीयूमधील देखरेख"),
        items: [
          bi("Central monitors for heart rate, blood pressure and oxygen", "हृदयगती, रक्तदाब व ऑक्सिजनसाठी सेंट्रल मॉनिटर्स"),
          bi("Regular neurological checks by the team", "टीमकडून नियमित मेंदू व नसांची तपासणी"),
          bi("Repeat CT or MRI when the doctor needs it", "डॉक्टरांना गरज वाटल्यास पुन्हा सीटी किंवा एमआरआय"),
        ],
      },
      {
        key: "treatment",
        title: bi("Facilities", "सुविधा"),
        items: [
          bi("Air-conditioned ICU", "वातानुकुलीत आयसीयू"),
          bi("Up-to-date ventilators", "अद्ययावत व्हेंटीलेटर्स"),
          bi("Central oxygen and central suction", "सेंट्रल ऑक्सिजन व सेंट्रल सक्शन"),
          bi("Special and deluxe air-conditioned rooms after the ICU stay", "आयसीयूनंतर स्पेशल व डिलक्स वातानुकुलीत रूम्स"),
        ],
      },
      {
        key: "recovery",
        title: bi("For families", "कुटुंबीयांसाठी"),
        items: [
          bi("The doctor will update the family on the patient's condition", "डॉक्टर रुग्णाच्या स्थितीबद्दल कुटुंबीयांना माहिती देतील"),
          bi("Please follow ICU visiting rules to protect patients from infection", "रुग्णांचे संसर्गापासून संरक्षण करण्यासाठी आयसीयू भेटीचे नियम पाळा"),
          bi("Counselling support is available", "समुपदेशन उपलब्ध आहे"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Can family members stay with the patient in the ICU?", "कुटुंबीय आयसीयूमध्ये रुग्णासोबत राहू शकतात का?"),
        a: bi("ICU visits are limited to protect patients. The staff will explain the visiting times and rules.", "रुग्णांच्या सुरक्षिततेसाठी आयसीयू भेटी मर्यादित असतात. कर्मचारी भेटीच्या वेळा व नियम समजावून सांगतील."),
      },
      {
        q: bi("Are ventilators available?", "व्हेंटीलेटर्स उपलब्ध आहेत का?"),
        a: bi("Yes. The ICU has up-to-date ventilators, central monitors, central oxygen and suction.", "होय. आयसीयूमध्ये अद्ययावत व्हेंटीलेटर्स, सेंट्रल मॉनिटर्स, सेंट्रल ऑक्सिजन व सक्शन आहे."),
      },
      {
        q: bi("Is cashless insurance accepted for ICU stays?", "आयसीयूसाठी कॅशलेस इन्शूरन्स चालतो का?"),
        a: bi("The centre offers a cashless facility. Please share the policy details with the front desk as early as possible.", "केंद्रात कॅशलेस सुविधा आहे. पॉलिसीचा तपशील शक्य तितक्या लवकर रिसेप्शनला द्या."),
      },
      {
        q: bi("What rooms are available after the ICU?", "आयसीयूनंतर कोणत्या रूम्स उपलब्ध आहेत?"),
        a: bi("Special and deluxe air-conditioned rooms.", "स्पेशल व डिलक्स वातानुकुलीत रूम्स."),
      },
    ],
  },

  "diagnostics-rehab": {
    sections: [
      {
        key: "symptoms",
        title: T.when,
        items: [
          bi("EEG: fits (epilepsy), fainting spells or unexplained confusion", "ईईजी: फिट (एपिलेप्सी), बेशुद्ध पडणे किंवा अकारण गोंधळ"),
          bi("EMG / nerve tests: tingling, numbness, nerve or muscle weakness", "ईएमजी / नसांच्या चाचण्या: मुंग्या, बधिरपणा, नस किंवा स्नायूंची कमजोरी"),
          bi("Sonography and 2D Echo: abdominal organs and the heart", "सोनोग्राफी व 2D Echo: पोटातील अवयव व हृदय"),
          bi("Physiotherapy: after stroke, injury, surgery, or for back and neck pain", "फिजीओथेरपी: स्ट्रोक, इजा, शस्त्रक्रियेनंतर किंवा पाठ व मानदुखीसाठी"),
        ],
      },
      {
        key: "emergency",
        title: T.emergency,
        items: [
          bi("A fit lasts more than 5 minutes, or fits repeat without waking up", "फिट ५ मिनिटांपेक्षा जास्त राहते, किंवा शुद्धीवर न येता पुन्हा पुन्हा येते"),
          bi("Sudden weakness or numbness starts", "अचानक कमजोरी किंवा बधिरपणा सुरू होतो"),
        ],
      },
      {
        key: "tests",
        title: T.prepare,
        items: [
          bi("EEG: wash hair the night before, no oil; take medicines as usual unless told otherwise", "ईईजी: आदल्या रात्री केस धुवा, तेल लावू नका; वेगळी सूचना नसल्यास औषधे नेहमीप्रमाणे घ्या"),
          bi("EMG: avoid creams or lotions on the skin on the day of the test", "ईएमजी: चाचणीच्या दिवशी त्वचेवर क्रीम किंवा लोशन लावू नका"),
          bi("Bring your doctor's referral and previous reports", "डॉक्टरांची चिठ्ठी व जुने रिपोर्ट सोबत आणा"),
        ],
      },
      {
        key: "treatment",
        title: bi("Services", "सेवा"),
        items: [
          bi("EEG (brain tracing) and EMG (nerve and muscle test)", "ईईजी (मेंदूचा आलेख) व ईएमजी (नस व स्नायू तपासणी)"),
          bi("Sonography and 2D Echo", "सोनोग्राफी व 2D Echo"),
          bi("Separate physiotherapy department", "स्वतंत्र फिजीओथेरपी विभाग"),
          bi("Counselling for patients and families", "रुग्ण व कुटुंबीयांसाठी समुपदेशन"),
        ],
      },
      {
        key: "recovery",
        title: T.recovery,
        items: [
          bi("A physiotherapy plan for exercises in the centre and at home", "केंद्रात व घरी करण्याच्या व्यायामांसाठी फिजीओथेरपी योजना"),
          bi("Test reports are shared with your treating doctor", "चाचणी अहवाल आपल्या उपचार करणाऱ्या डॉक्टरांना दिले जातात"),
        ],
      },
    ],
    faqs: [
      {
        q: bi("Is an EEG painful?", "ईईजी वेदनादायक असते का?"),
        a: bi("No. Small sensors are placed on the scalp to record brain activity. It is painless.", "नाही. मेंदूची क्रिया नोंदवण्यासाठी डोक्यावर लहान सेन्सर लावले जातात. ही चाचणी वेदनारहित असते."),
      },
      {
        q: bi("What does an EMG test show?", "ईएमजी चाचणीत काय कळते?"),
        a: bi("It checks how well nerves and muscles work, and helps find the cause of tingling, numbness or weakness.", "नसा व स्नायू किती चांगले काम करतात हे तपासते आणि मुंग्या, बधिरपणा किंवा कमजोरीचे कारण शोधण्यास मदत करते."),
      },
      {
        q: bi("Can I come only for physiotherapy?", "फक्त फिजीओथेरपीसाठी येऊ शकतो का?"),
        a: bi("Yes. Please call or WhatsApp to book a session and bring your doctor's advice if you have it.", "होय. सत्रासाठी फोन किंवा व्हॉट्सॲपद्वारे वेळ घ्या आणि असल्यास डॉक्टरांचा सल्ला सोबत आणा."),
      },
      {
        q: bi("Is counselling available for family members?", "कुटुंबीयांसाठी समुपदेशन उपलब्ध आहे का?"),
        a: bi("Yes. Counselling is offered to patients and their families.", "होय. रुग्ण व त्यांच्या कुटुंबीयांना समुपदेशन दिले जाते."),
      },
    ],
  },
};

export const getServiceDetail = (slug: string) => serviceDetails[slug];
