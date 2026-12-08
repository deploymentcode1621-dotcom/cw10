import { bi, type Bi } from "./bi";
import { site } from "./site";

export const faqs: { q: Bi; a: Bi; tag?: "stroke" }[] = [
  {
    tag: "stroke",
    q: bi("What should I do if someone shows signs of a stroke?", "एखाद्याला स्ट्रोकची लक्षणे दिसल्यास काय करावे?"),
    a: bi(
      "Note the time, call the stroke helpline 848284 3108 or an ambulance immediately, keep the person lying down and give nothing by mouth. Do not wait for the symptoms to pass.",
      "वेळ लिहून ठेवा, लगेच स्ट्रोक हेल्पलाइन ८४८२८४ ३१०८ वर किंवा रुग्णवाहिकेसाठी फोन करा, रुग्णाला झोपवा आणि तोंडाने काहीही देऊ नका. लक्षणे आपोआप जाण्याची वाट पाहू नका."
    ),
  },
  {
    tag: "stroke",
    q: bi("What exactly is a stroke (brain attack / paralysis)?", "स्ट्रोक (मेंदूचा झटका / लकवा) म्हणजे नेमके काय?"),
    a: bi(
      "A stroke happens when blood supply to part of the brain stops. In most cases a clot blocks a blood vessel (ischaemic stroke); in others a weak vessel bursts and bleeds into the brain (haemorrhagic stroke). Without blood, brain cells start dying within minutes, which is why it causes sudden weakness, speech trouble or loss of balance.",
      "मेंदूच्या एखाद्या भागाचा रक्तपुरवठा थांबल्यास स्ट्रोक होतो. बहुतेक वेळा रक्ताची गुठळी रक्तवाहिनी बंद करते (इस्केमिक स्ट्रोक); तर काही वेळा कमकुवत रक्तवाहिनी फुटून मेंदूत रक्तस्राव होतो (हेमरेजिक स्ट्रोक). रक्त न मिळाल्याने काही मिनिटांतच मेंदूच्या पेशी मरू लागतात, म्हणून अचानक अशक्तपणा, बोलण्यात अडचण किंवा तोल जाणे दिसते."
    ),
  },
  {
    tag: "stroke",
    q: bi("How can I recognise a stroke quickly? (BE FAST)", "स्ट्रोक पटकन कसा ओळखावा? (BE FAST)"),
    a: bi(
      "Remember BE FAST: Balance – sudden loss of balance or dizziness; Eyes – sudden blurred or lost vision; Face – one side drooping; Arm – weakness in one arm or leg; Speech – slurred or confused speech; Time – call the stroke helpline 848284 3108 immediately. Even one of these signs is enough to act.",
      "BE FAST लक्षात ठेवा: B – अचानक तोल जाणे किंवा चक्कर; E – अचानक दिसणे अंधुक होणे किंवा दृष्टी जाणे; F – चेहरा एका बाजूस झुकणे; A – एका हातात किंवा पायात कमजोरी; S – बोलणे अडखळणे किंवा गोंधळणे; T – वेळ न घालवता स्ट्रोक हेल्पलाइन ८४८२८४ ३१०८ वर फोन करा. यातील एक लक्षणही कृतीसाठी पुरेसे आहे."
    ),
  },
  {
    tag: "stroke",
    q: bi("Why is time so important in a stroke?", "स्ट्रोकमध्ये वेळ इतका महत्त्वाचा का आहे?"),
    a: bi(
      "The clot-dissolving and clot-removal treatments for a blocked-vessel stroke work only within the first few hours after symptoms start. The earlier the patient reaches a stroke-ready hospital, the more brain can be saved and the better the chance of walking and talking again. Always note the time the symptoms began.",
      "रक्तवाहिनी बंद झाल्यामुळे होणाऱ्या स्ट्रोकमध्ये गुठळी विरघळवणारे किंवा काढणारे उपचार लक्षणे सुरू झाल्यानंतरच्या पहिल्या काही तासांतच प्रभावी ठरतात. रुग्ण जितक्या लवकर स्ट्रोकसाठी सज्ज रुग्णालयात पोहोचेल तितका जास्त मेंदू वाचतो आणि पुन्हा चालण्या-बोलण्याची शक्यता वाढते. लक्षणे सुरू झाल्याची वेळ नक्की लक्षात ठेवा."
    ),
  },
  {
    tag: "stroke",
    q: bi("Which tests are done for a stroke at Ashwini Neuro Care?", "अश्विनी न्यूरो केअर येथे स्ट्रोकसाठी कोणत्या तपासण्या होतात?"),
    a: bi(
      "A high-speed Siemens CT scan quickly shows whether there is bleeding, the 1.5 T Siemens MRI detects even a small, early stroke, and the Philips Azurion Cath Lab & DSA shows the exact blockage or abnormal vessel (aneurysm, AV malformation) so it can be treated. All three are in the same building, so no time is lost travelling.",
      "हाय-स्पीड सिमेन्स सीटी स्कॅनमुळे रक्तस्राव आहे का ते लगेच समजते, १.५ टी सिमेन्स एमआरआयमुळे अगदी लहान व सुरुवातीचा स्ट्रोकही दिसतो, आणि फिलिप्स अझुरियन कॅथ लॅब व डीएसएमुळे नेमका अडथळा किंवा सदोष रक्तवाहिनी (ॲन्युरिझम, एव्ही मालफॉर्मेशन) दिसून उपचार करता येतात. तिन्ही सुविधा एकाच इमारतीत असल्याने प्रवासात वेळ वाया जात नाही."
    ),
  },
  {
    tag: "stroke",
    q: bi("The symptoms went away in a few minutes. Should I still see a doctor?", "लक्षणे काही मिनिटांत गेली. तरीही डॉक्टरांना दाखवावे का?"),
    a: bi(
      "Yes, urgently. Symptoms that come and go may be a 'mini-stroke' (TIA), a warning that a major stroke can follow within days. Get examined and scanned the same day.",
      "होय, तातडीने. येऊन जाणारी लक्षणे 'मिनी-स्ट्रोक' (TIA) असू शकतात, जे काही दिवसांत मोठा स्ट्रोक येण्याचा इशारा असतो. त्याच दिवशी तपासणी व स्कॅन करून घ्या."
    ),
  },
  {
    tag: "stroke",
    q: bi("Can a stroke be prevented, and is recovery possible?", "स्ट्रोक टाळता येतो का आणि रुग्ण बरा होऊ शकतो का?"),
    a: bi(
      "Many strokes can be prevented by controlling blood pressure, diabetes and cholesterol, stopping smoking and alcohol, staying active and taking prescribed medicines regularly. After a stroke, early treatment followed by regular physiotherapy helps many patients regain movement and speech; our separate physiotherapy department supports this recovery.",
      "रक्तदाब, मधुमेह व कोलेस्ट्रॉल नियंत्रणात ठेवणे, धूम्रपान व मद्यपान बंद करणे, नियमित व्यायाम आणि दिलेली औषधे नियमित घेणे यामुळे अनेक स्ट्रोक टाळता येतात. स्ट्रोकनंतर लवकर उपचार व नियमित फिजीओथेरपीमुळे अनेक रुग्णांची हालचाल व बोलणे परत येते; आमचा स्वतंत्र फिजीओथेरपी विभाग या पुनर्वसनात मदत करतो."
    ),
  },
  {
    q: bi("Where is Ashwini Accident & Neuro Care Center located?", "अश्विनी ॲक्सिडेंट अँड न्यूरो केअर सेंटर कोठे आहे?"),
    a: bi(`${site.address.en}, ${site.landmark.en}.`, `${site.address.mr}, ${site.landmark.mr}.`),
  },
  {
    q: bi("What are the OPD timings?", "ओपीडीची वेळ काय आहे?"),
    a: bi(
      `${site.opdHours.map((h) => h.label.en).join("; ")}. ${site.opdClosedNote.en}. Emergency care and the ambulance are available 24 hours on all days: call ${site.landline.display}.`,
      `${site.opdHours.map((h) => h.label.mr).join("; ")}. ${site.opdClosedNote.mr}. आपत्कालीन सेवा व रुग्णवाहिका सर्व दिवस २४ तास उपलब्ध: ${site.landline.display} वर फोन करा.`
    ),
  },
  {
    q: bi("Is cashless insurance available?", "कॅशलेस इन्शूरन्स सुविधा उपलब्ध आहे का?"),
    a: bi(
      `Yes. Cashless insurance facility is available at the centre.${site.insurers.length ? ` Partners include: ${site.insurers.join(", ")}.` : ""} Please call the front desk before admission to confirm your insurer and policy details.`,
      `होय. केंद्रात कॅशलेस इन्शूरन्स सुविधा उपलब्ध आहे.${site.insurers.length ? ` भागीदार: ${site.insurers.join(", ")}.` : ""} प्रवेशापूर्वी आपली विमा कंपनी व पॉलिसीची माहिती निश्चित करण्यासाठी रिसेप्शनला फोन करा.`
    ),
  },
  {
    q: bi("Which scans are available?", "कोणत्या तपासण्या उपलब्ध आहेत?"),
    a: bi(
      "1.5 T Siemens MAGNETOM Sempra MRI, high-speed multislice Siemens SOMATOM CT, sonography, 2D Echo, Cath Lab with DSA (Philips Azurion 5M20), EEG and EMG.",
      "१.५ टी सिमेन्स मॅग्नेटोम सेम्प्रा एमआरआय, हाय-स्पीड मल्टीस्लाईस सिमेन्स सोमाटोम सीटी, सोनोग्राफी, 2D Echo, डीएसएसह कॅथ लॅब (फिलिप्स अझुरियन ५एम२०), ईईजी व ईएमजी."
    ),
  },
  {
    q: bi("Is an ambulance available?", "रुग्णवाहिकेची सोय आहे का?"),
    a: bi(
      "A 24-hour ambulance service is available. Call 02382-225611 or the mobile numbers listed on this site.",
      "२४ तास रुग्णवाहिकेची सोय उपलब्ध आहे. ०२३८२-२२५६११ किंवा या संकेतस्थळावरील मोबाइल क्रमांकांवर फोन करा."
    ),
  },
  {
    q: bi("Who are the doctors at the centre?", "केंद्रातील डॉक्टर कोण आहेत?"),
    a: bi(
      "Dr. Sudhir Chandrakant Fattepurkar (M.B.B.S., M.S., M.Ch. Neurosurgery, Mumbai) is the brain and spine specialist, and Dr. (Mrs.) Geeta Sudhir Fattepurkar (M.B.B.S., D.G.O., D.M.R.E.) is the radiologist.",
      "डॉ. सुधीर चंद्रकांत फत्तेपूरकर (एम.बी.बी.एस., एम.एस., एम.सी.एच. न्यूरोसर्जरी, मुंबई) हे मेंदू व मणक्याचे तज्ञ आहेत आणि डॉ. सौ. गीता सुधीर फत्तेपूरकर (एम.बी.बी.एस., डी.जी.ओ., डी.एम.आर.ई.) या रेडिओलॉजिस्ट आहेत."
    ),
  },
];
