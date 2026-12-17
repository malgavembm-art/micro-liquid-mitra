"use strict";

const DEFAULT_CONTACT_PHONE = "7019405699";

const STORAGE_KEYS = {
  API_KEY: "agro_homeo_gemini_key",
  DIARY: "agro_homeo_spray_diary",
  PHONE: "agro_homeo_contact_phone"
};

const REMEDIES = [
  {
    id: "sulphur",
    name: "सल्फर (Sulphur)",
    potency: "30C",
    symptoms: ["सफेद फफूंद", "पत्ते पर धब्बे", "माहू और रस चूसने वाले कीड़े"],
    crops: ["गेहूँ", "कपास", "टमाटर", "मिर्च", "प्याज", "सब्ज़ियां और फल"],
    problemSummary: "पत्तों पर सफेद पाउडर जैसी फफूंद (पाउडरी मिल्ड्यू), चूर्णिल आसिता, रतुआ और रस चूसने वाले कीट।",
    dose15L: "15 लीटर पानी के पंप में 30 से 40 बूंद (लगभग 2 मिलीलीटर)",
    dose1L: "1 लीटर पानी में 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200-250 बूंद (लगभग 10-12 मिलीलीटर) वेंचुरी/टैंक से दें; 2 एकड़ के लिए 400-500 बूंद",
    timing: "सुबह 8 बजे से पहले या शाम 4 बजे के बाद छिड़काव करें। तेज़ धूप में न छिड़कें।",
    repeat: "5 से 7 दिन बाद ज़रूरत होने पर दोहराएं।"
  },
  {
    id: "silicea",
    name: "सिलिसिया (Silicea)",
    potency: "30C / 200C",
    symptoms: ["पौधे की वृद्धि रुकना", "पत्ते पीले पड़ना", "जड़ सड़न"],
    crops: ["गेहूँ", "धान", "गन्ना", "आलू", "सोयाबीन", "टमाटर"],
    problemSummary: "कमज़ोर तना, पौधे का बढ़ना रुक जाना, पोषण की कमी और फफूंद व कीड़ों के प्रति कमज़ोरी।",
    dose15L: "15 लीटर पंप में 30 बूंद (200C होने पर 20 बूंद)",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (200C होने पर 150 बूंद) जड़ क्षेत्र में दें; 2 एकड़ के लिए दोगुनी मात्रा",
    timing: "शाम के समय जड़ के पास और पत्तों पर हल्का छिड़काव करें।",
    repeat: "10 से 15 दिन में एक बार।"
  },
  {
    id: "arsenicum",
    name: "आर्सेनिकम एल्बम (Arsenicum Album)",
    potency: "30C",
    symptoms: ["पत्ते पर धब्बे", "जड़ सड़न", "पत्ते सूखना"],
    crops: ["टमाटर", "आलू", "मिर्च", "प्याज", "धान"],
    problemSummary: "पत्ती झुलसा (ब्लाइट), पत्तों के किनारे सूखना, काले-भूरे धब्बे और पानी भरने से सड़न।",
    dose15L: "15 लीटर पंप में 30 से 35 बूंद",
    dose1L: "1 लीटर पानी में 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200-250 बूंद (10-12 मिलीलीटर) पानी के साथ दें; 2 एकड़ के लिए 400-500 बूंद",
    timing: "सुबह या शाम साफ़ मौसम में पत्तों के दोनों तरफ़ छिड़काव करें।",
    repeat: "5 से 7 दिन के अंतर पर 2 बार।"
  },
  {
    id: "thuja",
    name: "थुजा ऑक्सीडेंटलिस (Thuja Occidentalis)",
    potency: "30C",
    symptoms: ["पत्ते मुड़ना", "माहू और रस चूसने वाले कीड़े", "फूल-फल झड़ना"],
    crops: ["मिर्च", "टमाटर", "कपास", "आलू", "सब्ज़ियां और फल"],
    problemSummary: "पत्ती मरोड़ (लीफ कर्ल), वायरस जैसे लक्षण, गांठें बनना और सफेद मक्खी से होने वाला नुकसान।",
    dose15L: "15 लीटर पंप में 30 से 40 बूंद",
    dose1L: "1 लीटर पानी में 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200-250 बूंद वेंचुरी के माध्यम से दें; 2 एकड़ के लिए 400-500 बूंद",
    timing: "शाम को पत्तों के नीचे की तरफ़ विशेष रूप से छिड़काव करें।",
    repeat: "हर 7 दिन पर 2 से 3 बार।"
  },
  {
    id: "cina",
    name: "सीना (Cina)",
    potency: "30C",
    symptoms: ["इल्ली और सुंडी", "माहू और रस चूसने वाले कीड़े", "जड़ सड़न"],
    crops: ["कपास", "सोयाबीन", "टमाटर", "मिर्च", "गन्ना", "धान"],
    problemSummary: "पत्ती खाने वाली इल्ली/सुंडी, तना छेदक, माहू, तेला, थ्रिप्स और जड़ के कीड़े।",
    dose15L: "15 लीटर पंप में 40 बूंद",
    dose1L: "1 लीटर पानी में 3 से 4 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 250-300 बूंद (लगभग 12-15 मिलीलीटर) जड़ों के पास दें; 2 एकड़ के लिए 500-600 बूंद",
    timing: "कीड़े सक्रिय होने पर शाम के समय छिड़काव करें।",
    repeat: "4 से 5 दिन बाद फिर जांच करके दोहराएं।"
  },
  {
    id: "cuprum",
    name: "क्यूप्रम मेटैलिकम (Cuprum Metallicum)",
    potency: "30C",
    symptoms: ["पत्ते पर धब्बे", "सफेद फफूंद", "पत्ते सूखना"],
    crops: ["आलू", "टमाटर", "प्याज", "मिर्च", "सब्ज़ियां और फल"],
    problemSummary: "पछेती/अगेती झुलसा, डाउनी मिल्ड्यू और नमी वाले मौसम में फैलने वाले फफूंद रोग।",
    dose15L: "15 लीटर पंप में 30 बूंद",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (लगभग 10 मिलीलीटर) दें; 2 एकड़ के लिए 400 बूंद",
    timing: "बारिश या ओस के बाद मौसम खुलते ही शाम को छिड़कें।",
    repeat: "7 दिन के अंतर पर।"
  },
  {
    id: "calcarea",
    name: "कैल्केरिया कार्बोनिका (Calcarea Carbonica)",
    potency: "30C",
    symptoms: ["फूल-फल झड़ना", "पौधे की वृद्धि रुकना", "पत्ते पीले पड़ना"],
    crops: ["टमाटर", "मिर्च", "कपास", "सोयाबीन", "सब्ज़ियां और फल"],
    problemSummary: "फूल व छोटे फल झड़ना, कैल्शियम की कमी जैसे लक्षण और मिट्टी से पोषण न ले पाना।",
    dose15L: "15 लीटर पंप में 30 बूंद",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (लगभग 10 मिलीलीटर) दें; 2 एकड़ के लिए 400 बूंद",
    timing: "फूल आने की अवस्था में सुबह या शाम हल्का छिड़काव।",
    repeat: "10 दिन के अंतर पर।"
  },
  {
    id: "carbo",
    name: "कार्बो वेजिटेबिलिस (Carbo Vegetabilis)",
    potency: "30C",
    symptoms: ["पत्ते पीले पड़ना", "जड़ सड़न", "पत्ते सूखना"],
    crops: ["धान", "गेहूँ", "गन्ना", "आलू", "प्याज"],
    problemSummary: "खेत में पानी भरने के बाद पौधे मुरझाना, पीला पड़ना और जड़ों में ऑक्सीजन की कमी।",
    dose15L: "15 लीटर पंप में 35 बूंद",
    dose1L: "1 लीटर पानी में 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200-250 बूंद (10-12 मिलीलीटर) जड़ क्षेत्र में दें; 2 एकड़ के लिए 400-500 बूंद",
    timing: "खेत से अतिरिक्त पानी निकालने के बाद शाम को छिड़काव करें।",
    repeat: "7 दिन बाद आवश्यकतानुसार।"
  },
  {
    id: "nux",
    name: "नक्स वोमिका (Nux Vomica)",
    potency: "30C",
    symptoms: ["पत्ते पीले पड़ना", "पौधे की वृद्धि रुकना", "पत्ते मुड़ना"],
    crops: ["गेहूँ", "धान", "कपास", "सोयाबीन", "गन्ना"],
    problemSummary: "अधिक रासायनिक खाद या खरपतवारनाशी के तनाव से पत्तों का झुलसना व वृद्धि रुकना।",
    dose15L: "15 लीटर पंप में 30 बूंद",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (लगभग 10 मिलीलीटर) दें; 2 एकड़ के लिए 400 बूंद",
    timing: "शाम के समय पूरे पौधे पर हल्का स्प्रे करें।",
    repeat: "5 से 7 दिन में एक बार।"
  },
  {
    name: "फेरम फॉस + काली फॉस (Ferrum Phos + Kali Phos)",
    potency: "6X / 30C",
    symptoms: ["गन्ने में पीलापन", "क्लोरोसिस", "पत्ते पीले पड़ना", "लोह तत्व की कमी"],
    crops: ["गन्ना", "धान", "गेहूँ"],
    problemSummary: "गन्ने में पीलापन (क्लोरोसिस), पोषक तत्वों की कमी और पत्तियों की हरीतिमा लौटाने के लिए।",
    dose15L: "15 लीटर पंप में 30-35 बूंद",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200-250 बूंद (10-12 मिलीलीटर) वेंचुरी/टैंक से चलाएं; 2 एकड़ के लिए 400-500 बूंद",
    timing: "सुबह या शाम के समय गन्ने की पत्तियों पर समान छिड़काव करें।",
    repeat: "7 से 10 दिन के अंतराल पर 2-3 बार।"
  },
  {
    name: "सीना + स्टेफिसेग्रिया (Cina + Staphysagria)",
    potency: "30C",
    symptoms: ["गन्ने का तना छेदक", "पोर छेदक", "कीट प्रकोप", "गोभ सूखना"],
    crops: ["गन्ना", "धान", "मक्का"],
    problemSummary: "गन्ने में तना छेदक (अर्ली शूट/टॉप बोरर) व कीट प्रकोप से गोभ सूखने की रोकथाम के लिए।",
    dose15L: "15 लीटर पंप में 30 बूंद",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (लगभग 10 मिलीलीटर) दें; 2 एकड़ के लिए 400 बूंद",
    timing: "शाम के समय गन्ने की गोभ और तने पर स्प्रे करें।",
    repeat: "5 से 7 दिन में दोहराएं।"
  },
  {
    name: "आर्सेनिकम एल्बम + कार्बो वेज (Arsenicum + Carbo Veg)",
    potency: "30C",
    symptoms: ["गन्ने में जड़ सड़न", "लाल सड़न", "पौधा मुरझाना", "जड़ कमजोर होना"],
    crops: ["गन्ना", "आलू", "टमाटर"],
    problemSummary: "गन्ने में जड़ सड़न, लाल सड़न (Red Rot) के शुरुआती लक्षण और जलभराव से हुए तनाव में उपयोगी।",
    dose15L: "15 लीटर पंप में 30 बूंद (जड़ों के पास ड्रेचिंग/स्प्रे)",
    dose1L: "1 लीटर पानी में 2 से 3 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 250 बूंद (लगभग 12 मिलीलीटर) जड़ों के पास दें; 2 एकड़ के लिए 500 बूंद",
    timing: "सुबह या शाम जड़ क्षेत्र और निचले तने पर छिड़काव करें।",
    repeat: "हर 5 से 7 दिन में।"
  },
  {
    name: "सल्फर + नैट्रम म्यूर (Sulphur + Natrum Mur)",
    potency: "30C / 200C",
    symptoms: ["गन्ने की बढ़वार रुकना", "मीठास कम होना", "पतला तना"],
    keywords: ["8 महीने", "आठ महीने", "बढ़वार", "मीठास", "गन्ना", "गन्ने", "स्प्रे", "मोटाई", "शुगर"],
    crops: ["गन्ना", "सब्ज़ियां और फल"],
    problemSummary: "गन्ने की तेज़ बढ़वार, मोटाई और रस में मीठास (शुगर रिकवरी) बढ़ाने के लिए टॉनिक उपाय।",
    dose15L: "15 लीटर पंप में 25-30 बूंद",
    dose1L: "1 लीटर पानी में 2 बूंद",
    dripDose: "1 एकड़ ड्रिप सिंचाई में 200 बूंद (लगभग 10 मिलीलीटर) चलाएं; 2 एकड़ के लिए 400 बूंद",
    timing: "शाम के समय पत्तियों पर हल्का स्प्रे करें।",
    repeat: "15 दिन के अंतराल पर 2 बार।"
  }
];

let currentPhotoDataUrl = "";
let currentPhotoMime = "image/jpeg";
let lastDiagnosisForDiary = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function getApiKey() {
  return (localStorage.getItem(STORAGE_KEYS.API_KEY) || "").trim();
}

function updateModeBadge() {
  const badge = document.getElementById("modeBadge");
  const hint = document.getElementById("apiHintBox");
  const key = getApiKey();
  if (key) {
    badge.textContent = "एआई फ़ोटो मोड चालू";
    badge.className = "badge badge-online";
    hint.textContent = "आपकी जेमिनी एआई की सेव है। फ़ोटो अपलोड करके पूरी एआई जांच कर सकते हैं।";
  } else {
    badge.textContent = "ऑफ़लाइन मोड";
    badge.className = "badge badge-offline";
    hint.textContent = "बिना एआई की के यह फ़ोटो के रंग और धब्बों की शुरुआती जांच करेगा। पूरी एआई जांच के लिए सेटिंग्स में मुफ़्त गूगल जेमिनी की जोड़ सकते हैं।";
  }
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
}

function initTabs() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
}

function populateGuideFilters() {
  const cropSel = document.getElementById("guideCropFilter");
  const symSel = document.getElementById("guideSymptomFilter");
  const crops = new Set();
  const symptoms = new Set();

  REMEDIES.forEach((r) => {
    r.crops.forEach((c) => crops.add(c));
    r.symptoms.forEach((s) => symptoms.add(s));
  });

  Array.from(crops).forEach((crop) => {
    const opt = document.createElement("option");
    opt.value = crop;
    opt.textContent = crop;
    cropSel.appendChild(opt);
  });

  Array.from(symptoms).forEach((sym) => {
    const opt = document.createElement("option");
    opt.value = sym;
    opt.textContent = sym;
    symSel.appendChild(opt);
  });
}

function renderRemedies() {
  const cropFilter = document.getElementById("guideCropFilter").value;
  const symFilter = document.getElementById("guideSymptomFilter").value;
  const query = document.getElementById("guideSearchInput").value.trim().toLowerCase();
  const list = document.getElementById("remedyList");
  list.innerHTML = "";

  const filtered = REMEDIES.filter((r) => {
    const matchCrop = cropFilter === "all" || r.crops.includes(cropFilter);
    const matchSym = symFilter === "all" || r.symptoms.includes(symFilter);
    const haystack = [r.name, r.problemSummary, ...r.crops, ...r.symptoms].join(" ").toLowerCase();
    const matchQuery = !query || haystack.includes(query);
    return matchCrop && matchSym && matchQuery;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card muted";
    empty.textContent = "इस खोज के लिए कोई दवा नहीं मिली। फ़िल्टर बदलकर देखें।";
    list.appendChild(empty);
    return;
  }

  filtered.forEach((r) => {
    const card = document.createElement("article");
    card.className = "remedy-card";

    const top = document.createElement("div");
    top.className = "remedy-top";
    const title = document.createElement("h3");
    title.className = "remedy-title";
    title.textContent = r.name;
    const pot = document.createElement("span");
    pot.className = "remedy-potency";
    pot.textContent = "पोटेंसी: " + r.potency;
    top.appendChild(title);
    top.appendChild(pot);

    const pProb = document.createElement("p");
    pProb.className = "remedy-meta";
    pProb.innerHTML = "<strong>किस समस्या में:</strong> " + escapeHtml(r.problemSummary);

    const pDose = document.createElement("p");
    pDose.className = "remedy-meta";
    pDose.innerHTML =
      "<strong>स्प्रे (छिड़काव):</strong> " + escapeHtml(r.dose15L) + " | " + escapeHtml(r.dose1L) +
      (r.dripDose ? "<br><strong>ड्रिप सिंचाई (प्रति एकड़ मात्रा):</strong> " + escapeHtml(r.dripDose) : "");

    const pTime = document.createElement("p");
    pTime.className = "remedy-meta";
    pTime.innerHTML = "<strong>छिड़काव विधि:</strong> " + escapeHtml(r.timing) + " " + escapeHtml(r.repeat);

    const tags = document.createElement("div");
    tags.className = "tag-row";
    r.crops.slice(0, 5).forEach((c) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = c;
      tags.appendChild(span);
    });

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row";

    const speakBtn = document.createElement("button");
    speakBtn.type = "button";
    speakBtn.className = "btn btn-accent btn-sm";
    speakBtn.textContent = "🔊 सुनें";
    speakBtn.addEventListener("click", () => {
      speakHindi(getRemedySpeechText(r));
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-ghost btn-sm";
    addBtn.textContent = "📒 स्प्रे डायरी में भरें";
    addBtn.addEventListener("click", () => {
      prefillDiary({
        crop: cropFilter !== "all" ? cropFilter : r.crops[0],
        problem: symFilter !== "all" ? symFilter : r.symptoms[0],
        medicine: r.name + " " + r.potency + " - " + r.dose15L,
        notes: r.timing
      });
    });

    btnRow.appendChild(speakBtn);
    btnRow.appendChild(addBtn);

    card.appendChild(top);
    card.appendChild(pProb);
    card.appendChild(pDose);
    card.appendChild(pTime);
    card.appendChild(tags);
    card.appendChild(btnRow);
    list.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function prefillDiary(data) {
  document.getElementById("diaryCrop").value = data.crop || "";
  document.getElementById("diaryProblem").value = data.problem || "";
  document.getElementById("diaryMedicine").value = data.medicine || "";
  document.getElementById("diaryNotes").value = data.notes || "";
  switchTab("tab-diary");
  showToast("दवा की जानकारी डायरी फॉर्म में भर दी गई है।");
}

function loadDiary() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.DIARY) || "[]");
  } catch {
    return [];
  }
}

function saveDiary(entries) {
  localStorage.setItem(STORAGE_KEYS.DIARY, JSON.stringify(entries));
}

function renderDiary() {
  const entries = loadDiary();
  const container = document.getElementById("diaryList");
  container.innerHTML = "";

  if (entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "अभी डायरी में कोई रिकॉर्ड नहीं है।";
    container.appendChild(empty);
    return;
  }

  entries.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "diary-item";

    const head = document.createElement("div");
    head.className = "diary-item-head";
    const strong = document.createElement("strong");
    strong.textContent = entry.crop + " (" + entry.date + ")";
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-ghost btn-sm";
    delBtn.textContent = "हटाएं";
    delBtn.addEventListener("click", () => {
      const updated = loadDiary().filter((x) => x.id !== entry.id);
      saveDiary(updated);
      renderDiary();
      showToast("रिकॉर्ड हटा दिया गया।");
    });
    head.appendChild(strong);
    head.appendChild(delBtn);

    const pProb = document.createElement("div");
    pProb.className = "remedy-meta";
    pProb.innerHTML = "<strong>समस्या:</strong> " + escapeHtml(entry.problem);

    const pMed = document.createElement("div");
    pMed.className = "remedy-meta";
    pMed.innerHTML = "<strong>उपचार:</strong> " + escapeHtml(entry.medicine);

    item.appendChild(head);
    item.appendChild(pProb);
    item.appendChild(pMed);

    if (entry.notes) {
      const pNotes = document.createElement("div");
      pNotes.className = "remedy-meta";
      pNotes.innerHTML = "<strong>नोट्स:</strong> " + escapeHtml(entry.notes);
      item.appendChild(pNotes);
    }

    if (entry.thumb) {
      const img = document.createElement("img");
      img.className = "diary-thumb";
      img.src = entry.thumb;
      img.alt = "फ़सल फ़ोटो";
      item.appendChild(img);
    }

    container.appendChild(item);
  });
}

function createSmallThumbnail(dataUrl) {
  return new Promise((resolve) => {
    if (!dataUrl) return resolve("");
    const img = new Image();
    img.onload = () => {
      const canvas = document.getElementById("analysisCanvas");
      const max = 140;
      const scale = Math.min(max / img.width, max / img.height, 1);
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.65));
    };
    img.onerror = () => resolve("");
    img.src = dataUrl;
  });
}

function analyzeImageLocally(dataUrl, crop, notes) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.getElementById("analysisCanvas");
      const w = 120;
      const h = Math.max(1, Math.round((img.height / img.width) * w));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const pixels = ctx.getImageData(0, 0, w, h).data;

      let green = 0;
      let yellow = 0;
      let brownDark = 0;
      let whitish = 0;
      const total = w * h;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        if (r > 205 && g > 205 && b > 205) {
          whitish++;
        } else if (r > 135 && g > 125 && b < 110 && r >= g - 15) {
          yellow++;
        } else if (g > r + 10 && g > b + 10) {
          green++;
        } else if (r > b + 12 && g < 130 && r < 160) {
          brownDark++;
        }
      }

      const greenPct = Math.round((green / total) * 100);
      const yellowPct = Math.round((yellow / total) * 100);
      const brownPct = Math.round((brownDark / total) * 100);
      const whitePct = Math.round((whitish / total) * 100);

      let matchedSymptom = "पत्ते पर धब्बे";
      let observation = "फ़ोटो के रंग विश्लेषण से पत्ती या पौधे पर हल्के धब्बे या तनाव के संकेत दिख रहे हैं।";
      let remedyIds = ["sulphur", "arsenicum"];

      const noteText = (notes || "").toLowerCase();
      if (noteText.includes("कीड़") || noteText.includes("माहू") || noteText.includes("सुंडी") || noteText.includes("इल्ली")) {
        matchedSymptom = "माहू और रस चूसने वाले कीड़े";
        observation = "आपके लिखे लक्षणों के अनुसार रस चूसने वाले कीट या इल्ली की संभावना है।";
        remedyIds = ["cina", "thuja"];
      } else if (whitePct > 22) {
        matchedSymptom = "सफेद फफूंद";
        observation = "फ़ोटो में सफेद या हल्के धूसर रंग का हिस्सा अधिक (" + whitePct + "%) है, जो सफेद फफूंद (पाउडरी मिल्ड्यू) का संकेत हो सकता है।";
        remedyIds = ["sulphur", "cuprum"];
      } else if (yellowPct > 18) {
        matchedSymptom = "पत्ते पीले पड़ना";
        observation = "फ़ोटो में पीलापन अधिक (" + yellowPct + "%) दिख रहा है, जो पोषण की कमी, जलभराव या क्लोरोसिस का संकेत हो सकता है।";
        remedyIds = ["silicea", "carbo", "calcarea"];
      } else if (brownPct > 20) {
        matchedSymptom = "पत्ते पर धब्बे";
        observation = "फ़ोटो में भूरे या गहरे रंग के धब्बे (" + brownPct + "%) दिख रहे हैं, जो पत्ती धब्बा या झुलसा रोग हो सकता है।";
        remedyIds = ["arsenicum", "cuprum"];
      }

      const picks = REMEDIES.filter((r) => remedyIds.includes(r.id));
      resolve({
        title: "फ़ोटो का शुरुआती ऑफ़लाइन विश्लेषण",
        source: "ऑफ़लाइन रंग जांच",
        summary: observation,
        stats: "हरा हिस्सा: " + greenPct + "% | पीलापन: " + yellowPct + "% | भूरे धब्बे: " + brownPct + "% | सफेद हिस्सा: " + whitePct + "%",
        crop: crop || "फ़सल (सामान्य)",
        symptom: matchedSymptom,
        remedies: picks
      });
    };
    img.src = dataUrl;
  });
}

let cachedGeminiModel = "";

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function compressImageForAi(dataUrl, maxDim = 1024) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.getElementById("analysisCanvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve({
        dataUrl: canvas.toDataURL("image/jpeg", 0.75),
        mime: "image/jpeg"
      });
    };
    img.onerror = () => resolve({ dataUrl, mime: "image/jpeg" });
    img.src = dataUrl;
  });
}

async function discoverGeminiModels(apiKey) {
  const fallback = [
    "gemini-3-flash-preview",
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash"
  ];
  const candidates = cachedGeminiModel ? [cachedGeminiModel] : [];
  try {
    const res = await fetchWithTimeout(
      "https://generativelanguage.googleapis.com/v1beta/models?key=" + encodeURIComponent(apiKey),
      {},
      8000
    );
    if (res.ok) {
      const data = await res.json();
      const models = (data.models || [])
        .filter((m) => {
          const name = (m.name || "").toLowerCase();
          const methods = m.supportedGenerationMethods || [];
          return methods.includes("generateContent") &&
            name.includes("gemini") &&
            !name.includes("embedding") &&
            !name.includes("imagen") &&
            !name.includes("veo") &&
            !name.includes("tts") &&
            !name.includes("audio") &&
            !name.includes("robotics") &&
            !name.includes("computer-use");
        })
        .map((m) => m.name.replace(/^models\//, ""));

      models.sort((a, b) => {
        const score = (n) => {
          let s = 0;
          if (n.includes("flash")) s += 100;
          if (!n.includes("lite")) s += 15;
          if (n === "gemini-2.5-flash") s -= 80;
          const ver = n.match(/gemini-(\d+(?:\.\d+)?)/);
          if (ver) s += parseFloat(ver[1]) * 20;
          return s;
        };
        return score(b) - score(a);
      });

      models.forEach((m) => {
        if (!candidates.includes(m)) candidates.push(m);
      });
    }
  } catch {
    // Use fallback list if ListModels fails or times out
  }
  fallback.forEach((m) => {
    if (!candidates.includes(m)) candidates.push(m);
  });
  return candidates;
}

async function callGeminiWithAutoModel(apiKey, parts, joiner = "\n") {
  const models = await discoverGeminiModels(apiKey);
  let lastError = "एआई सेवा से समय पर उत्तर नहीं मिला।";

  for (const model of models.slice(0, 4)) {
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);
    try {
      const res = await fetchWithTimeout(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts }] })
      }, 45000);

      if (res.ok) {
        const json = await res.json();
        const text = json && json.candidates && json.candidates[0] && json.candidates[0].content &&
          json.candidates[0].content.parts && json.candidates[0].content.parts.map((p) => p.text || "").join(joiner);
        if (text) {
          cachedGeminiModel = model;
          return text;
        }
        lastError = "एआई से कोई स्पष्ट उत्तर प्राप्त नहीं हुआ।";
        continue;
      }

      const errText = await res.text();
      lastError = "API त्रुटि (" + res.status + "): " + errText.slice(0, 140);
      if (res.status === 404 || res.status === 400 || res.status === 429 || res.status >= 500) {
        if (cachedGeminiModel === model) cachedGeminiModel = "";
        continue;
      }
      throw new Error(lastError);
    } catch (err) {
      if (err && err.name === "AbortError") {
        lastError = "नेटवर्क धीमा होने से समय समाप्त हो गया।";
        continue;
      }
      throw err;
    }
  }

  throw new Error(lastError);
}

async function analyzeWithGemini(apiKey, dataUrl, mime, crop, notes) {
  const compressed = await compressImageForAi(dataUrl, 800);
  const base64Data = compressed.dataUrl.split(",")[1];
  const isAutoCrop = !crop || crop === "auto";
  const promptText = [
    "आप एक अनुभवी माइक्रो लिक्विड कृषि विशेषज्ञ और फसल रोग सलाहकार हैं।",
    "कृपया इस फसल की फोटो को ध्यान से देखें और सरल, साफ़ हिंदी में जवाब दें। उत्तर में कहीं भी मार्कडाउन चिह्न (* या #) का उपयोग न करें।",
    isAutoCrop
      ? "फसल का नाम किसान ने नहीं चुना है: कृपया सबसे पहले फोटो से फसल/पौधे की पहचान करें, फिर रोग या पोषक तत्व की कमी (deficiency) का निदान करें।"
      : "किसान द्वारा बताई गई फसल: " + crop,
    crop === "गन्ना" ? "विशेष संदर्भ (गन्ना): गन्ने में पीलापन/क्लोरोसिस, तना छेदक (बोरर), जड़ या लाल सड़न (Red Rot) तथा बढ़वार व मीठास बढ़ाने से जुड़े माइक्रो लिक्विड उपायों पर विशेष ध्यान दें।" : "",
    notes ? "किसान द्वारा बताए लक्षण: " + notes : "",
    "कृपया नीचे दिए बिंदुओं में स्पष्ट उत्तर दें:",
    "1. पौधे या फ़सल की पहचान: सबसे पहले बताएं कि फोटो में दिख रहा यह कौन-सा पौधा या फ़सल है (सामान्य हिंदी नाम लिखें; यदि पत्तों से 100% पक्का न हो तो सबसे संभावित पौधे का नाम और पहचान का कारण बताएं)।",
    "2. पौधे की स्थिति और रोग/कमी/कीट: यह पौधा स्वस्थ है या इसमें कोई रोग, कीट या पोषक तत्व की कमी है? संभावित समस्या और उसके मुख्य कारण बताएं।",
    "3. माइक्रो लिक्विड उपचार: यदि कोई रोग/कमी/कीट हो तो कौन-सी माइक्रो लिक्विड दवा और किस पोटेंसी (जैसे 30C या 200C) में उपयोग करें? (यदि पौधा स्वस्थ लगे तो केवल सामान्य देखभाल बताएं।)",
    "4. मात्रा और छिड़काव/ड्रिप विधि: स्प्रे (छिड़काव) के लिए 15 लीटर पानी के पंप और 1 लीटर पानी में कितनी बूंदें मिलाएं, तथा ड्रिप सिंचाई (Drip Irrigation) के लिए प्रति एकड़ (1 एकड़ व 2 एकड़ में) कितनी मात्रा दें, कब और कितनी बार उपयोग करें?",
    "5. जरूरी सावधानियां (जैसे सुबह/शाम छिड़काव और गंभीर स्थिति में कृषि विशेषज्ञ से सलाह)।"
  ].filter(Boolean).join("\n");

  return callGeminiWithAutoModel(apiKey, [
    { text: promptText },
    { inline_data: { mime_type: compressed.mime || mime || "image/jpeg", data: base64Data } }
  ], "\n");
}

function showLocalAnalysisResult(res) {
  const card = document.getElementById("photoResultCard");
  document.getElementById("photoResultTitle").textContent = res.title;
  document.getElementById("photoResultSource").textContent = res.source;

  const body = document.getElementById("photoResultBody");
  body.innerHTML = "";

  const obsDiv = document.createElement("div");
  obsDiv.className = "result-block";
  obsDiv.innerHTML = "<strong>अवलोकन:</strong> " + escapeHtml(res.summary) + "<br><span class=\"muted\">" + escapeHtml(res.stats) + "</span>";
  body.appendChild(obsDiv);

  res.remedies.forEach((r) => {
    const rDiv = document.createElement("div");
    rDiv.className = "result-block";
    rDiv.innerHTML =
      "<strong>सुझाई गई दवा:</strong> " + escapeHtml(r.name) + " (" + escapeHtml(r.potency) + ")<br>" +
      "<strong>उपयोग:</strong> " + escapeHtml(r.problemSummary) + "<br>" +
      "<strong>स्प्रे (छिड़काव):</strong> " + escapeHtml(r.dose15L) + "<br>" +
      (r.dripDose ? "<strong>ड्रिप सिंचाई (प्रति एकड़ मात्रा):</strong> " + escapeHtml(r.dripDose) + "<br>" : "") +
      "<strong>समय:</strong> " + escapeHtml(r.timing);
    body.appendChild(rDiv);
  });

  const noteDiv = document.createElement("div");
  noteDiv.className = "info-banner";
  noteDiv.textContent = "नोट: यह ऑफ़लाइन रंग-आधारित शुरुआती जांच है। सटीक रोग पहचान के लिए नीचे 'उपचार गाइड' देखें या सेटिंग्स में मुफ़्त गूगल एआई की जोड़ें।";
  body.appendChild(noteDiv);

  const firstMed = res.remedies[0] ? (res.remedies[0].name + " " + res.remedies[0].potency + " - " + res.remedies[0].dose15L) : "";
  lastDiagnosisForDiary = {
    crop: res.crop,
    problem: res.symptom,
    medicine: firstMed,
    notes: res.summary
  };

  const firstRec = res.remedies[0];
  lastSpokenResultText = res.summary + (firstRec
    ? " सुझाई गई माइक्रो लिक्विड दवा है " + firstRec.name + " " + firstRec.potency + "। मात्रा: " + firstRec.dose15L + "। " + firstRec.timing
    : "");
  updateWhatsappShareLink(res.crop + " - " + res.symptom + "\n" + lastSpokenResultText);

  card.classList.remove("hidden");
}

function showAiAnalysisResult(text, crop, notes) {
  const card = document.getElementById("photoResultCard");
  document.getElementById("photoResultTitle").textContent = "एआई फ़ोटो जांच परिणाम";
  document.getElementById("photoResultSource").textContent = "जेमिनी एआई";

  const body = document.getElementById("photoResultBody");
  body.textContent = text;

  lastDiagnosisForDiary = {
    crop: crop || "फ़सल",
    problem: notes || "फ़ोटो एआई जांच",
    medicine: "एआई सुझाव अनुसार माइक्रो लिक्विड उपचार",
    notes: text.slice(0, 180)
  };
  lastSpokenResultText = text;
  updateWhatsappShareLink((crop ? "फ़सल: " + crop + "\n" : "") + text);

  card.classList.remove("hidden");
}

function initPhotoSection() {
  const input = document.getElementById("photoInput");
  const loadPhonePhotosBtn = document.getElementById("loadPhonePhotosBtn");
  const phoneGalleryBox = document.getElementById("phoneGalleryBox");
  const phoneGalleryGrid = document.getElementById("phoneGalleryGrid");
  const closeGalleryBtn = document.getElementById("closeGalleryBtn");
  const openCameraBtn = document.getElementById("openCameraBtn");
  const cameraBox = document.getElementById("cameraBox");
  const cameraVideo = document.getElementById("cameraVideo");
  const snapPhotoBtn = document.getElementById("snapPhotoBtn");
  const closeCameraBtn = document.getElementById("closeCameraBtn");
  const previewBox = document.getElementById("previewBox");
  const previewImg = document.getElementById("photoPreview");
  const clearBtn = document.getElementById("clearPhotoBtn");
  const analyzeBtn = document.getElementById("analyzePhotoBtn");
  const saveDiaryBtn = document.getElementById("saveResultDiaryBtn");
  const copyLocalUrlBtn = document.getElementById("copyLocalUrlBtn");
  let activeStream = null;
  const isLocalHost = ["127.0.0.1", "localhost"].includes(window.location.hostname);
  const publicAppUrl = "https://malgavembm-art.github.io/micro-liquid-mitra/";

  if (!isLocalHost && loadPhonePhotosBtn) {
    loadPhonePhotosBtn.classList.add("hidden");
  }

  if (copyLocalUrlBtn) {
    copyLocalUrlBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(publicAppUrl);
        showToast("ऑनलाइन ऐप लिंक कॉपी हो गया! अब कहीं भी पेस्ट करें।");
      } catch {
        showToast("लिंक: " + publicAppUrl);
      }
    });
  }

  function stopCamera() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    cameraVideo.srcObject = null;
    cameraBox.classList.add("hidden");
  }

  function loadPickedFile(file) {
    if (!file) return;
    stopCamera();
    currentPhotoMime = file.type || "image/jpeg";
    const reader = new FileReader();
    reader.onload = () => {
      currentPhotoDataUrl = String(reader.result || "");
      previewImg.src = currentPhotoDataUrl;
      previewBox.classList.remove("hidden");
      phoneGalleryBox.classList.add("hidden");
      document.getElementById("photoResultCard").classList.add("hidden");
    };
    reader.readAsDataURL(file);
  }

  input.addEventListener("change", (e) => loadPickedFile(e.target.files && e.target.files[0]));

  async function selectServerPhoto(item) {
    try {
      const res = await fetch("/api/photo?path=" + encodeURIComponent(item.path));
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      loadPickedFile(blob);
      showToast("फ़ोटो चुन ली गई: " + item.name);
    } catch {
      showToast("फ़ोटो लोड करने में समस्या आई।");
    }
  }

  loadPhonePhotosBtn.addEventListener("click", async () => {
    loadPhonePhotosBtn.disabled = true;
    loadPhonePhotosBtn.textContent = "⏳ फ़ोटो खोजी जा रही हैं...";
    try {
      const res = await fetch("/api/photos");
      if (!res.ok) throw new Error("server unavailable");
      const data = await res.json();
      const photos = data.photos || [];
      phoneGalleryGrid.innerHTML = "";
      if (photos.length === 0) {
        phoneGalleryGrid.innerHTML = "<p class=\"muted\" style=\"grid-column:1/-1;margin:4px 0;\">फ़ोन के कैमरा या पिक्चर्स फ़ोल्डर में कोई फ़ोटो नहीं मिली।</p>";
      } else {
        photos.forEach((item) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gallery-item";
          const img = document.createElement("img");
          img.src = "/api/photo?path=" + encodeURIComponent(item.path);
          img.alt = item.name;
          img.loading = "lazy";
          const label = document.createElement("span");
          label.textContent = item.folder + " / " + item.name;
          btn.appendChild(img);
          btn.appendChild(label);
          btn.addEventListener("click", () => selectServerPhoto(item));
          phoneGalleryGrid.appendChild(btn);
        });
      }
      phoneGalleryBox.classList.remove("hidden");
    } catch {
      showToast("कृपया इसे ब्राउज़र लिंक से खोलें या फ़ाइल चुनें बटन आज़माएं।");
    } finally {
      loadPhonePhotosBtn.disabled = false;
      loadPhonePhotosBtn.textContent = "📱 फ़ोन की ताज़ा फ़ोटो दिखाएं (कैमरा / गैलरी)";
    }
  });

  closeGalleryBtn.addEventListener("click", () => {
    phoneGalleryBox.classList.add("hidden");
  });

  openCameraBtn.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("लाइव कैमरा उपलब्ध नहीं है, ऊपर फ़ोन की ताज़ा फ़ोटो बटन उपयोग करें।");
      return;
    }
    try {
      stopCamera();
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });
      cameraVideo.srcObject = activeStream;
      cameraBox.classList.remove("hidden");
    } catch {
      showToast("कैमरा अनुमति नहीं मिली, ऊपर फ़ोन की ताज़ा फ़ोटो बटन से चुनें।");
    }
  });

  snapPhotoBtn.addEventListener("click", () => {
    if (!cameraVideo.videoWidth) {
      showToast("कैमरा अभी तैयार हो रहा है, एक सेकंड रुकें।");
      return;
    }
    const canvas = document.getElementById("analysisCanvas");
    canvas.width = cameraVideo.videoWidth;
    canvas.height = cameraVideo.videoHeight;
    canvas.getContext("2d").drawImage(cameraVideo, 0, 0, canvas.width, canvas.height);
    currentPhotoMime = "image/jpeg";
    currentPhotoDataUrl = canvas.toDataURL("image/jpeg", 0.9);
    previewImg.src = currentPhotoDataUrl;
    previewBox.classList.remove("hidden");
    document.getElementById("photoResultCard").classList.add("hidden");
    stopCamera();
    showToast("फ़ोटो खींच ली गई है।");
  });

  closeCameraBtn.addEventListener("click", stopCamera);

  clearBtn.addEventListener("click", () => {
    currentPhotoDataUrl = "";
    input.value = "";
    previewImg.removeAttribute("src");
    previewBox.classList.add("hidden");
    document.getElementById("photoResultCard").classList.add("hidden");
  });

  analyzeBtn.addEventListener("click", async () => {
    if (!currentPhotoDataUrl) {
      showToast("कृपया पहले फ़सल की फ़ोटो चुनें या कैमरा से लें।");
      return;
    }
    const crop = document.getElementById("photoCropSelect").value;
    const notes = document.getElementById("photoNotes").value.trim();
    const apiKey = getApiKey();

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "⏳ जांच हो रही है...";

    try {
      if (apiKey) {
        const aiText = await analyzeWithGemini(apiKey, currentPhotoDataUrl, currentPhotoMime, crop, notes);
        showAiAnalysisResult(aiText, crop, notes);
      } else {
        const localRes = await analyzeImageLocally(currentPhotoDataUrl, crop, notes);
        showLocalAnalysisResult(localRes);
      }
    } catch (err) {
      showToast("ऑनलाइन जांच में समस्या आई, ऑफ़लाइन जांच दिखाई जा रही है।");
      const localRes = await analyzeImageLocally(currentPhotoDataUrl, crop, notes);
      localRes.summary = (err && err.message ? err.message + " — " : "") + localRes.summary;
      showLocalAnalysisResult(localRes);
    } finally {
      analyzeBtn.disabled = false;
      analyzeBtn.textContent = "🔍 फ़ोटो से रोग और उपचार जानें";
    }
  });

  saveDiaryBtn.addEventListener("click", async () => {
    if (!lastDiagnosisForDiary) return;
    const thumb = await createSmallThumbnail(currentPhotoDataUrl);
    const entries = loadDiary();
    entries.unshift({
      id: Date.now(),
      crop: lastDiagnosisForDiary.crop,
      date: new Date().toISOString().slice(0, 10),
      problem: lastDiagnosisForDiary.problem,
      medicine: lastDiagnosisForDiary.medicine,
      notes: lastDiagnosisForDiary.notes,
      thumb
    });
    saveDiary(entries);
    renderDiary();
    showToast("परिणाम स्प्रे डायरी में सेव हो गया।");
  });
}

function initDiarySection() {
  const dateInput = document.getElementById("diaryDate");
  dateInput.value = new Date().toISOString().slice(0, 10);

  document.getElementById("diaryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const crop = document.getElementById("diaryCrop").value.trim();
    const date = document.getElementById("diaryDate").value;
    const problem = document.getElementById("diaryProblem").value.trim();
    const medicine = document.getElementById("diaryMedicine").value.trim();
    const notes = document.getElementById("diaryNotes").value.trim();
    if (!crop || !date || !problem || !medicine) {
      showToast("कृपया सभी ज़रूरी जानकारी भरें।");
      return;
    }

    const entries = loadDiary();
    entries.unshift({
      id: Date.now(),
      crop,
      date,
      problem,
      medicine,
      notes,
      thumb: ""
    });
    saveDiary(entries);
    renderDiary();
    e.target.reset();
    dateInput.value = new Date().toISOString().slice(0, 10);
    showToast("स्प्रे रिकॉर्ड सेव हो गया।");
  });
}

function getContactPhone() {
  const saved = (localStorage.getItem(STORAGE_KEYS.PHONE) || "").replace(/\D/g, "");
  return saved || DEFAULT_CONTACT_PHONE;
}

function toWhatsAppDigits(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return digits || "91" + DEFAULT_CONTACT_PHONE;
}

function formatDisplayPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return "+91 " + digits;
  if (digits.length === 12 && digits.startsWith("91")) return "+91 " + digits.slice(2);
  return "+" + digits;
}

function updateContactLinks() {
  const waDigits = toWhatsAppDigits(getContactPhone());
  const telHref = "tel:+" + waDigits;
  const waText = encodeURIComponent("नमस्ते, मुझे माइक्रो लिक्विड फ़सल मित्र के बारे में जानकारी चाहिए।");
  const waHref = "https://wa.me/" + waDigits + "?text=" + waText;

  const displayEl = document.getElementById("contactDisplayNumber");
  const waLink = document.getElementById("whatsappContactLink");
  const callLink = document.getElementById("callContactLink");
  if (displayEl) displayEl.textContent = formatDisplayPhone(getContactPhone());
  if (waLink) waLink.href = waHref;
  if (callLink) callLink.href = telHref;
}

function updateWhatsappShareLink(reportText) {
  const shareBtn = document.getElementById("whatsappShareBtn");
  if (!shareBtn) return;
  const waDigits = toWhatsAppDigits(getContactPhone());
  const msg = "माइक्रो लिक्विड जांच रिपोर्ट:\n\n" + String(reportText || "").slice(0, 1400);
  shareBtn.href = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(msg);
}

function initSettingsSection() {
  const input = document.getElementById("apiKeyInput");
  input.value = getApiKey();

  const phoneInput = document.getElementById("contactPhoneInput");
  if (phoneInput) {
    phoneInput.value = getContactPhone();
    document.getElementById("savePhoneBtn").addEventListener("click", () => {
      const digits = phoneInput.value.replace(/\D/g, "");
      if (digits.length < 10) {
        showToast("कृपया कम से कम 10 अंकों का सही मोबाइल नंबर डालें।");
        return;
      }
      localStorage.setItem(STORAGE_KEYS.PHONE, digits);
      phoneInput.value = digits;
      updateContactLinks();
      showToast("संपर्क नंबर सेव हो गया।");
    });
    document.getElementById("resetPhoneBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.PHONE);
      phoneInput.value = DEFAULT_CONTACT_PHONE;
      updateContactLinks();
      showToast("डिफ़ॉल्ट नंबर 7019405699 सेट हो गया।");
    });
  }

  document.getElementById("saveKeyBtn").addEventListener("click", () => {
    const val = input.value.trim();
    if (!val) {
      showToast("कृपया मान्य एपीआई की डालें।");
      return;
    }
    localStorage.setItem(STORAGE_KEYS.API_KEY, val);
    cachedGeminiModel = "";
    updateModeBadge();
    showToast("जेमिनी एपीआई की सेव हो गई।");
  });

  document.getElementById("clearKeyBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.API_KEY);
    cachedGeminiModel = "";
    input.value = "";
    updateModeBadge();
    showToast("एपीआई की हटा दी गई।");
  });

  const confirmBox = document.getElementById("clearDiaryConfirm");
  document.getElementById("clearDiaryBtn").addEventListener("click", () => {
    confirmBox.classList.remove("hidden");
  });
  document.getElementById("confirmClearDiaryNo").addEventListener("click", () => {
    confirmBox.classList.add("hidden");
  });
  document.getElementById("confirmClearDiaryYes").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.DIARY);
    confirmBox.classList.add("hidden");
    renderDiary();
    showToast("स्प्रे डायरी साफ़ कर दी गई।");
  });
}

let lastSpokenResultText = "";

function stopSpeaking() {
  if (window.AndroidVoice && typeof window.AndroidVoice.stopSpeaking === "function") {
    window.AndroidVoice.stopSpeaking();
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function speakHindi(text, delayMs = 250) {
  if (!text) {
    showToast("सुनने के लिए अभी कोई परिणाम नहीं है।");
    return;
  }
  const statusEl = document.getElementById("voiceStatus");
  const cleanText = String(text).replace(/[*#`_]/g, " ").trim();
  if (statusEl) {
    statusEl.textContent = "उत्तर: " + cleanText;
    statusEl.classList.remove("hidden");
  }
  if (window.AndroidVoice && typeof window.AndroidVoice.speak === "function") {
    stopSpeaking();
    setTimeout(() => {
      window.AndroidVoice.speak(cleanText);
    }, delayMs);
    return;
  }
  if (!("speechSynthesis" in window)) {
    showToast("इस ब्राउज़र में बोलकर सुनाने की सुविधा उपलब्ध नहीं है।");
    return;
  }
  stopSpeaking();
  setTimeout(() => {
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "hi-IN";
    const voices = window.speechSynthesis.getVoices() || [];
    const hiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("hi"));
    if (hiVoice) utter.voice = hiVoice;
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }, delayMs);
}

function getRemedySpeechText(r) {
  return r.name + ", पोटेंसी " + r.potency + "। उपयोग: " + r.problemSummary + " मात्रा: " + r.dose15L + "। " + r.timing;
}

function detectCropFromSpeech(text) {
  const map = [
    ["गेहूँ", ["गेहूँ", "गेहूं", "gehu", "gehun", "wheat"]],
    ["धान", ["धान", "चावल", "dhan", "paddy", "rice"]],
    ["कपास", ["कपास", "नरमा", "kapas", "cotton"]],
    ["गन्ना", ["गन्ना", "गन्ने", "ईख", "ganna", "ganne", "sugarcane"]],
    ["टमाटर", ["टमाटर", "tamatar", "tomato"]],
    ["आलू", ["आलू", "alu", "aloo", "potato"]],
    ["मिर्च", ["मिर्च", "mirch", "mirchi", "chilli"]],
    ["प्याज", ["प्याज", "pyaj", "pyaz", "onion"]],
    ["सोयाबीन", ["सोयाबीन", "soybean", "soyabean"]],
    ["सब्ज़ियां और फल", ["सब्जी", "सब्ज़ी", "फल", "sabji", "sabzi"]]
  ];
  const lower = text.toLowerCase();
  for (const [crop, words] of map) {
    if (words.some((w) => lower.includes(w))) return crop;
  }
  return "";
}

function scoreRemedy(remedy, query, crop, sym) {
  const lower = (query || "").toLowerCase();
  let score = 0;

  if (crop) {
    if (!remedy.crops || !remedy.crops.includes(crop)) return -1;
    score += 100;
    if (remedy.crops[0] === crop) score += 40;
  }

  if (sym && remedy.symptoms && remedy.symptoms.includes(sym)) {
    score += 50;
  }

  const keywords = Array.isArray(remedy.keywords) ? remedy.keywords : [];
  for (const kw of keywords) {
    if (kw && lower.includes(kw.toLowerCase())) score += 25;
  }

  const fields = [
    remedy.name,
    remedy.problemSummary,
    remedy.timing,
    ...(remedy.symptoms || [])
  ];
  for (const field of fields) {
    if (!field) continue;
    const fLower = field.toLowerCase();
    for (const token of lower.split(/\s+/)) {
      if (token.length >= 2 && fLower.includes(token)) score += 5;
    }
  }

  return score;
}

function findBestRemedy(query, crop, sym) {
  const candidates = REMEDIES.filter((r) => (!crop || r.crops.includes(crop)));
  const pool = candidates.length ? candidates : REMEDIES;
  let best = null;
  let bestScore = -1;
  for (const r of pool) {
    const s = scoreRemedy(r, query, crop, sym);
    if (s > bestScore) {
      bestScore = s;
      best = r;
    }
  }
  return best;
}

function detectSymptomFromSpeech(text) {
  const map = [
    ["पत्ते पीले पड़ना", ["पील", "peel", "yellow"]],
    ["सफेद फफूंद", ["सफेद", "फफूंद", "पाउडर", "safed", "fafund", "powder", "fungus"]],
    ["पत्ते पर धब्बे", ["धब्ब", "झुलसा", "काला", "भूरा", "dhabb", "spot", "blight"]],
    ["माहू और रस चूसने वाले कीड़े", ["माहू", "तेला", "मक्खी", "कीड़", "mahu", "aphid", "thrips", "whitefly"]],
    ["इल्ली और सुंडी", ["इल्ली", "सुंडी", "सूंडी", "illi", "sundi", "worm"]],
    ["जड़ सड़न", ["जड़", "सड़न", "सड़", "उखटा", "jad", "root", "rot"]],
    ["फूल-फल झड़ना", ["फूल", "फल", "झड़", "गिर", "phool", "phal"]],
    ["पत्ते मुड़ना", ["मुड़", "मरोड़", "सिकुड़", "curl", "mud"]],
    ["पौधे की वृद्धि रुकना", ["वृद्धि", "बढ़", "रुक", "कमज़ोर", "kamzor", "growth"]]
  ];
  const lower = text.toLowerCase();
  for (const [sym, words] of map) {
    if (words.some((w) => lower.includes(w))) return sym;
  }
  return "";
}

async function askGeminiVoiceQuestion(apiKey, question) {
  return callGeminiWithAutoModel(apiKey, [
    {
      text: "आप एक माइक्रो लिक्विड कृषि सहायक हैं। किसान के इस सवाल का सरल, साफ़ हिंदी में 2 से 3 छोटे वाक्यों में जवाब दें: " + question
    }
  ], " ");
}

async function handleVoiceTranscript(transcript) {
  const statusEl = document.getElementById("voiceStatus");
  const t = (transcript || "").trim();
  if (!t) return;
  statusEl.textContent = "सुना गया: " + t;
  statusEl.classList.remove("hidden");
  const lower = t.toLowerCase();

  if (lower.includes("चुप") || lower.includes("आवाज़ रोक") || lower.includes("बंद कर") || lower.includes("stop")) {
    stopSpeaking();
    showToast("आवाज़ रोक दी गई।");
    return;
  }

  if (lower.includes("क्या कर सकते") || lower.includes("क्या-क्या") || lower.includes("मदद") || lower.includes("कैसे चला") || lower.includes("कौन हो") || lower.includes("help")) {
    speakHindi("मैं आपकी फ़सल की फ़ोटो जांचकर रोग पहचान सकता हूँ, माइक्रो लिक्विड दवा और छिड़काव की मात्रा बता सकता हूँ, और स्प्रे डायरी में रिकॉर्ड रख सकता हूँ। आप बोलकर भी कह सकते हैं, जैसे टमाटर के पत्ते पीले हैं, या कैमरा खोलो।");
    return;
  }

  if (lower.includes("नमस्ते") || lower.includes("हैलो") || lower.includes("हाय") || lower.includes("hello")) {
    speakHindi("नमस्ते! बताइए आपकी किस फ़सल या समस्या में मदद करूँ?");
    return;
  }

  if (lower.includes("सुनाओ") || lower.includes("पढ़") || lower.includes("read")) {
    if (lastSpokenResultText) {
      speakHindi(lastSpokenResultText);
    } else {
      speakHindi("अभी कोई जांच परिणाम नहीं है। पहले फ़ोटो या लक्षण से जांच करें।");
    }
    return;
  }

  if (lower.includes("डायरी") || lower.includes("रिकॉर्ड") || lower.includes("diary")) {
    if (lower.includes("सेव") && lastDiagnosisForDiary) {
      document.getElementById("saveResultDiaryBtn").click();
      speakHindi("परिणाम स्प्रे डायरी में सेव कर दिया गया है।");
    } else {
      switchTab("tab-diary");
      speakHindi("स्प्रे डायरी खोल दी है।");
    }
    return;
  }

  if (lower.includes("सेटिंग") || lower.includes("setting")) {
    switchTab("tab-settings");
    speakHindi("सेटिंग्स खोल दी हैं।");
    return;
  }

  if (lower.includes("गाइड") || lower.includes("उपचार दिखा") || lower.includes("दवा दिखा")) {
    switchTab("tab-guide");
    speakHindi("उपचार गाइड खोल दी है।");
    return;
  }

  if (lower.includes("ताज़ा फ़ोटो") || lower.includes("गैलरी")) {
    switchTab("tab-photo");
    document.getElementById("loadPhonePhotosBtn").click();
    speakHindi("फ़ोन की ताज़ा फ़ोटो दिखा रहा हूँ।");
    return;
  }

  if (lower.includes("फ़ोटो खींच") || lower.includes("फोटो खींच") || lower.includes("फोटो ले") || lower.includes("snap")) {
    switchTab("tab-photo");
    document.getElementById("snapPhotoBtn").click();
    return;
  }

  if (lower.includes("कैमरा") || lower.includes("camera")) {
    switchTab("tab-photo");
    document.getElementById("openCameraBtn").click();
    return;
  }

  if (
    lower.includes("पहचान") ||
    lower.includes("कौन सा पौधा") ||
    lower.includes("कौनसा पौधा") ||
    lower.includes("पौधा बता") ||
    lower.includes("identify") ||
    lower.includes("which plant")
  ) {
    switchTab("tab-photo");
    if (currentPhotoDataUrl) {
      document.getElementById("analyzePhotoBtn").click();
    } else {
      speakHindi("पौधे की पहचान करने के लिए कृपया पहले कैमरा खोलकर फ़ोटो लें या गैलरी से फ़ोटो चुनें।");
    }
    return;
  }

  const crop = detectCropFromSpeech(t);
  const sym = detectSymptomFromSpeech(t);

  if (lower.includes("जांच") || lower.includes("चेक") || lower.includes("रोग बता") || lower.includes("इलाज बता")) {
    switchTab("tab-photo");
    if (crop) document.getElementById("photoCropSelect").value = crop;
    if (!lower.includes("फ़ोटो जांच") && !lower.includes("फोटो जांच")) {
      document.getElementById("photoNotes").value = t;
    }
    if (currentPhotoDataUrl) {
      document.getElementById("analyzePhotoBtn").click();
    } else if (crop || sym) {
      document.getElementById("guideCropFilter").value = crop || "all";
      document.getElementById("guideSymptomFilter").value = sym || "all";
      renderRemedies();
      switchTab("tab-guide");
      const firstCard = findBestRemedy(t, crop, sym);
      if (firstCard) {
        speakHindi(getRemedySpeechText(firstCard));
      } else {
        speakHindi("संबंधित दवाएं स्क्रीन पर दिखा दी हैं।");
      }
    } else {
      speakHindi("कृपया पहले फ़सल की फ़ोटो चुनें या कैमरा से लें।");
    }
    return;
  }

  if (crop || sym) {
    if (currentPhotoDataUrl) {
      if (crop) document.getElementById("photoCropSelect").value = crop;
      document.getElementById("photoNotes").value = t;
      switchTab("tab-photo");
      document.getElementById("analyzePhotoBtn").click();
      return;
    }
    document.getElementById("guideCropFilter").value = crop || "all";
    document.getElementById("guideSymptomFilter").value = sym || "all";
    document.getElementById("guideSearchInput").value = "";
    renderRemedies();
    switchTab("tab-guide");
    const firstMatch = findBestRemedy(t, crop, sym);
    if (firstMatch) {
      speakHindi(getRemedySpeechText(firstMatch));
    } else {
      speakHindi("आपकी फ़सल के अनुसार उपचार गाइड दिखा दी है।");
    }
    return;
  }

  const apiKey = getApiKey();
  if (apiKey) {
    statusEl.textContent = "सुना गया: " + t + " (उत्तर तैयार हो रहा है...)";
    try {
      const answer = await askGeminiVoiceQuestion(apiKey, t);
      if (answer) {
        speakHindi(answer);
        return;
      }
    } catch {
      // Fall back to local response
    }
  }

  speakHindi("मुझे यह कमांड समझ नहीं आया। कृपया फ़सल या लक्षण बोलें, जैसे टमाटर के पत्ते पीले हैं, या कैमरा खोलने को कहें।");
}

function initVoiceControls() {
  const voiceBtn = document.getElementById("voiceCmdBtn");
  const stopBtn = document.getElementById("stopSpeakBtn");
  const statusEl = document.getElementById("voiceStatus");
  const speakResultBtn = document.getElementById("speakResultBtn");

  if (speakResultBtn) {
    speakResultBtn.addEventListener("click", () => {
      speakHindi(lastSpokenResultText);
    });
  }

  stopBtn.addEventListener("click", () => {
    stopSpeaking();
    showToast("आवाज़ रोक दी गई।");
  });

  if (window.AndroidVoice && typeof window.AndroidVoice.startVoiceInput === "function") {
    const resetVoiceBtn = () => {
      voiceBtn.classList.remove("voice-btn-listening");
      voiceBtn.textContent = "🎤 बोलकर कमांड दें";
    };

    window.onAndroidVoiceResult = (text) => {
      resetVoiceBtn();
      handleVoiceTranscript(text || "");
    };

    window.onAndroidVoiceError = () => {
      resetVoiceBtn();
      showToast("आवाज़ साफ़ नहीं मिली या माइक अनुमति नहीं है।");
    };

    voiceBtn.addEventListener("click", () => {
      stopSpeaking();
      voiceBtn.classList.add("voice-btn-listening");
      voiceBtn.textContent = "🎙️ सुन रहा हूँ...";
      statusEl.textContent = "बोलिए: जैसे 'टमाटर के पत्ते पीले हैं', 'फोटो जांच करो', 'कैमरा खोलो'...";
      statusEl.classList.remove("hidden");
      try {
        window.AndroidVoice.startVoiceInput();
      } catch {
        resetVoiceBtn();
        showToast("माइक चालू करने में समस्या आई।");
      }
    });
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    voiceBtn.addEventListener("click", () => {
      showToast("बोलकर कमांड देने के लिए कृपया इसे क्रोम ब्राउज़र में खोलें।");
    });
    return;
  }

  let recognition = null;
  let listening = false;

  voiceBtn.addEventListener("click", () => {
    if (listening && recognition) {
      recognition.stop();
      return;
    }
    stopSpeaking();
    recognition = new SpeechRec();
    recognition.lang = "hi-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      listening = true;
      voiceBtn.classList.add("voice-btn-listening");
      voiceBtn.textContent = "🎙️ सुन रहा हूँ... (रोकने के लिए दबाएं)";
      statusEl.textContent = "बोलिए: जैसे 'टमाटर के पत्ते पीले हैं', 'फोटो जांच करो', 'कैमरा खोलो'...";
      statusEl.classList.remove("hidden");
    };

    recognition.onresult = (event) => {
      const text = event.results && event.results[0] && event.results[0][0] ? event.results[0][0].transcript : "";
      handleVoiceTranscript(text);
    };

    recognition.onerror = () => {
      showToast("आवाज़ साफ़ नहीं मिली या माइक अनुमति नहीं है।");
    };

    recognition.onend = () => {
      listening = false;
      voiceBtn.classList.remove("voice-btn-listening");
      voiceBtn.textContent = "🎤 बोलकर कमांड दें";
    };

    try {
      recognition.start();
    } catch {
      listening = false;
      showToast("माइक चालू करने में समस्या आई।");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  populateGuideFilters();
  renderRemedies();
  document.getElementById("guideCropFilter").addEventListener("change", renderRemedies);
  document.getElementById("guideSymptomFilter").addEventListener("change", renderRemedies);
  document.getElementById("guideSearchInput").addEventListener("input", renderRemedies);

  initPhotoSection();
  initDiarySection();
  initSettingsSection();
  initVoiceControls();
  renderDiary();
  updateModeBadge();
  updateContactLinks();
});
