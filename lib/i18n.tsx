"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Lang, Localized } from "./types";

const en = {
  "brand.name": "Leafwise",
  "brand.line": "A friendly guide to plant problems",

  "nav.diagnose": "Diagnose",
  "nav.library": "Library",
  "nav.home": "Leafwise home",

  "lang.label": "Change language",
  "lang.other": "हिंदी",

  "common.back": "Back",
  "common.continue": "Next",
  "common.startOver": "Start a new diagnosis",
  "common.changeAnswers": "Change my answers",
  "common.optional": "Optional",
  "common.selected": "selected",

  "home.eyebrow": "Plant health, in plain words",
  "home.title": "Something wrong with your crop?",
  "home.lede":
    "Tell us what you are seeing — where it started, what it looks like, how the weather has been. We will suggest the most likely diseases and what you can do about them. No photo needed.",
  "home.cta": "Start diagnosis",
  "home.secondary": "Browse the library",
  "home.note": "Takes about two minutes. Works on slow internet. English and हिंदी.",
  "home.howTitle": "How it works",
  "home.step1Title": "Pick your crop",
  "home.step1Text":
    "Five common crops to start with: tomato, potato, rice, wheat and maize.",
  "home.step2Title": "Describe what you see",
  "home.step2Text":
    "Which part is affected, what it looks like, the colour, how fast it is spreading, and the weather.",
  "home.step3Title": "See what it might be",
  "home.step3Text":
    "Likely diseases in order, with home remedies and chemical sprays kept separate.",
  "home.indexTitle": "What is in the guide",
  "home.indexNote":
    "Every disease lives in a JSON file, so new crops can be added without touching the code.",
  "home.honestyTitle": "Just so you know",
  "home.honestyText":
    "Leafwise works from symptoms, the way an experienced farmer would. It is not a lab test, so treat the answer as a starting point — especially before you spend money on sprays.",

  "wizard.eyebrow": "Diagnosis",
  "wizard.stepOf": "Step {current} of {total}",
  "wizard.plant.title": "Which plant is it?",
  "wizard.plant.hint":
    "Pick the crop you are looking at. We will stick to that plant's common problems.",
  "wizard.where.title": "Where do you see the problem?",
  "wizard.where.hint":
    "Tick every part that looks affected. If you remember where it started, that helps.",
  "wizard.look.title": "What does it look like?",
  "wizard.look.hint": "Tick everything you can see. Start with the most obvious thing.",
  "wizard.colour.title": "What colour is it?",
  "wizard.colour.hint":
    "Pick the colours you can actually see on the damaged parts, not the healthy green.",
  "wizard.spread.title": "How fast is it spreading?",
  "wizard.spread.hint": "Think back to how the crop looked three or four days ago.",
  "wizard.weather.title": "What has the weather been like?",
  "wizard.weather.hint": "The last week or two, not just today.",
  "wizard.conditions.title": "Weather and watering",
  "wizard.conditions.hint": "Two quick questions about the past week.",
  "wizard.watering.title": "How do you water the crop?",
  "wizard.watering.hint":
    "Water sitting on the leaves is how a lot of fungal problems get started.",
  "wizard.notes.title": "Anything else we should know?",
  "wizard.notes.hint":
    "Optional. Say it in your own words — a smell, a pattern, what you have already sprayed.",
  "wizard.notes.placeholder":
    "For example: brown rings on the lower leaves that moved up after three days of rain. I sprayed neem once.",
  "wizard.review": "Your answers",
  "wizard.reviewHint": "Change anything you like before you continue.",
  "wizard.submit": "See what it could be",
  "wizard.required": "Pick at least one option to continue.",
  "wizard.stepPlant": "Plant",
  "wizard.stepWhere": "Where",
  "wizard.stepLook": "Looks like",
  "wizard.stepColour": "Colour",
  "wizard.stepSpread": "Speed",
  "wizard.stepWeather": "Weather",
  "wizard.stepWater": "Watering",
  "wizard.stepNotes": "Notes",

  "result.eyebrow": "Result",
  "result.forPlant": "on your {plant}",
  "result.titleKnown": "Most likely: {disease}",
  "result.titleNoMatch": "Nothing fits well enough",
  "result.ledeKnown":
    "Going by what you described, this is the closest match. The other possibilities are listed below.",
  "result.ledeNoMatch":
    "Your answers do not clearly point to any disease in this guide. That is still useful — it might be insects, a nutrient problem, or something we have not covered yet.",
  "result.noMatchAdvice":
    "Try changing an answer and running it again, look at the closest matches below, or ask your local extension officer. Holes and chewed edges are usually insects, not disease.",
  "result.closest": "Closest match",
  "result.ranked": "Likely causes, in order",
  "result.confidence": "How close",
  "result.confidence.high": "Good fit",
  "result.confidence.moderate": "Possible",
  "result.confidence.low": "Loose fit",
  "result.confidence.weak": "Unlikely",
  "result.what": "What it is",
  "result.why": "What causes it",
  "result.treatment": "What you can do",
  "result.organic": "Without chemicals",
  "result.chemical": "Chemical sprays",
  "result.chemicalNote":
    "Only use products approved in your country. Read the label, and wait the number of days it lists before harvesting.",
  "result.prevention": "How to avoid it next season",
  "result.expert": "When to get help",
  "result.disclaimerTitle": "A quick note",
  "result.disclaimer":
    "This is guidance, not a lab test. Symptoms overlap, and even a confident-looking match can be wrong. If this crop is your main income, check with your extension officer or a plant clinic before buying chemicals.",
  "result.holesNote":
    "You mentioned holes or chewed edges. Those usually come from insects rather than disease, so take the match below with a pinch of salt.",
  "result.answers": "What you told us",
  "result.emptyTitle": "Start with a plant",
  "result.emptyText":
    "This page needs a completed diagnosis first. It takes about two minutes and you do not need to upload anything.",
  "result.emptyCta": "Start diagnosis",
  "result.library": "Open the library",
  "result.pathogen": "Caused by",
  "result.notes": "Your description",

  "library.eyebrow": "Library",
  "library.title": "Plants and diseases",
  "library.lede":
    "A plain-language reference for the crops in this guide. Search by crop, disease or symptom.",
  "library.search": "Search the library",
  "library.searchPlaceholder": "Try “blight”, “rust”, “spots”…",
  "library.count": "{count} diseases",
  "library.emptyTitle": "Nothing matched that",
  "library.emptyText":
    "Try a shorter word, a crop name, or a symptom like “spots”.",
  "library.diagnose": "Diagnose this plant",
  "library.symptoms": "Common signs",
  "library.treatment": "Treatment and prevention",
  "library.organic": "Natural",
  "library.chemical": "Chemical",
  "library.prevention": "Prevention",

  "severity.mild": "Mild",
  "severity.moderate": "Moderate",
  "severity.serious": "Serious",

  "type.fungal": "Fungal",
  "type.bacterial": "Bacterial",
  "type.viral": "Viral",
  "type.oomycete": "Fungus-like",

  "footer.note": "A simple symptom-based guide to common crop diseases.",
  "footer.disclaimer":
    "Guidance only. For serious losses, check with your local extension officer or plant clinic.",
};

type Dict = typeof en;

const hi: Record<keyof Dict, string> = {
  "brand.name": "लीफवाइज़",
  "brand.line": "पौधों की समस्याओं के लिए एक फ़ील्ड गाइड",

  "nav.diagnose": "जाँच",
  "nav.library": "संदर्भ",
  "nav.home": "लीफवाइज़ होम",

  "lang.label": "भाषा बदलें",
  "lang.other": "English",

  "common.back": "पीछे",
  "common.continue": "आगे",
  "common.startOver": "नई जाँच शुरू करें",
  "common.changeAnswers": "जवाब बदलें",
  "common.optional": "वैकल्पिक",
  "common.selected": "चुने गए",

  "home.eyebrow": "पौधों की समस्याओं के लिए फ़ील्ड गाइड",
  "home.title": "जानिए आपकी फ़सल में क्या समस्या है।",
  "home.lede":
    "कुछ सवालों के जवाब दीजिए — समस्या कहाँ से शुरू हुई, कैसी दिखती है, मौसम कैसा रहा। लीफवाइज़ सबसे संभावित बीमारियाँ और आगे का रास्ता बताता है। न कैमरा, न कोई फ़ोटो अपलोड।",
  "home.cta": "जाँच शुरू करें",
  "home.secondary": "संदर्भ देखें",
  "home.note": "लगभग दो मिनट। धीमे इंटरनेट पर भी चलेगा। English और हिंदी।",
  "home.howTitle": "यह कैसे काम करता है",
  "home.step1Title": "अपनी फ़सल चुनें",
  "home.step1Text": "शुरुआत के लिए पाँच आम फ़सलें: टमाटर, आलू, धान, गेहूँ और मक्का।",
  "home.step2Title": "जो दिख रहा है बताएँ",
  "home.step2Text":
    "पौधे का हिस्सा, धब्बे या पीलापन, रंग, कितनी तेज़ी से फैल रहा है, और मौसम।",
  "home.step3Title": "नतीजा पढ़ें",
  "home.step3Text":
    "संभावित बीमारियाँ क्रम में, जैविक और रासायनिक इलाज अलग-अलग।",
  "home.indexTitle": "इस गाइड में",
  "home.indexNote":
    "बीमारियाँ JSON डेटा में हैं, इसलिए ऐप बदले बिना नई फ़सलें जोड़ी जा सकती हैं।",
  "home.honestyTitle": "यह क्या है",
  "home.honestyText":
    "लीफवाइज़ लक्षणों से तर्क करता है, जैसे कोई अनुभवी किसान करता। यह प्रयोगशाला जाँच की जगह नहीं ले सकता, इसलिए जवाब को शुरुआती बिंदु मानें — खासकर रासायनिक छिड़काव पर खर्च करने से पहले।",

  "wizard.eyebrow": "जाँच",
  "wizard.stepOf": "चरण {current} / {total}",
  "wizard.plant.title": "कौन-सा पौधा प्रभावित है?",
  "wizard.plant.hint":
    "जिस फ़सल के सामने खड़े हैं उसे चुनें। गाइड उसी पौधे की आम बीमारियाँ दिखाएगा।",
  "wizard.where.title": "समस्या कहाँ दिख रही है?",
  "wizard.where.hint":
    "पौधे के सभी हिस्से चुनें जिन पर लक्षण हैं। याद हो तो सोचें कि शुरुआत कहाँ से हुई।",
  "wizard.look.title": "वह कैसा दिखता है?",
  "wizard.look.hint": "जो भी लागू हो, सब चुनें। सबसे साफ़ लक्षण से शुरू करें।",
  "wizard.colour.title": "प्रभावित हिस्सों का रंग क्या है?",
  "wizard.colour.hint": "जो रंग सच में दिख रहे हैं वही चुनें। स्वस्थ हरा छोड़ दें।",
  "wizard.spread.title": "यह कितनी तेज़ी से फैल रहा है?",
  "wizard.spread.hint": "तीन-चार दिन पहले की फ़सल से तुलना करें।",
  "wizard.weather.title": "मौसम कैसा रहा है?",
  "wizard.weather.hint": "सिर्फ़ आज नहीं, पिछले एक-दो हफ़्ते के बारे में सोचें।",
  "wizard.conditions.title": "मौसम और सिंचाई",
  "wizard.conditions.hint": "पिछले हफ़्ते के बारे में दो छोटे सवाल।",
  "wizard.watering.title": "फ़सल में पानी कैसे दिया जाता है?",
  "wizard.watering.hint":
    "पत्तियों पर रुका पानी फफूंद रोगों की एक आम शुरुआत है।",
  "wizard.notes.title": "कुछ और बताना चाहेंगे?",
  "wizard.notes.hint":
    "वैकल्पिक। अपने शब्दों में लिखें — कोई गंध, कोई पैटर्न, अब तक क्या छिड़का है।",
  "wizard.notes.placeholder":
    "उदाहरण: नीचे की पत्तियों पर भूरे छल्ले, तीन दिन बारिश के बाद ऊपर बढ़े। एक बार नीम छिड़का।",
  "wizard.review": "आपके जवाब",
  "wizard.reviewHint": "भेजने से पहले किसी भी जवाब को बदलने के लिए पीछे जा सकते हैं।",
  "wizard.submit": "संभावित कारण देखें",
  "wizard.required": "आगे बढ़ने के लिए कम से कम एक विकल्प चुनें।",
  "wizard.stepPlant": "पौधा",
  "wizard.stepWhere": "कहाँ",
  "wizard.stepLook": "रूप",
  "wizard.stepColour": "रंग",
  "wizard.stepSpread": "फैलाव",
  "wizard.stepWeather": "मौसम",
  "wizard.stepWater": "सिंचाई",
  "wizard.stepNotes": "टिप्पणी",

  "result.eyebrow": "जाँच",
  "result.forPlant": "{plant} के लिए",
  "result.titleKnown": "सबसे संभावित: {disease}",
  "result.titleNoMatch": "कोई भरोसेमंद मेल नहीं",
  "result.ledeKnown":
    "आपके बताए लक्षणों के आधार पर यह सबसे नज़दीकी मेल है। बाकी संभावनाएँ नीचे क्रम में दी गई हैं।",
  "result.ledeNoMatch":
    "आपके जवाब इस गाइड की किसी एक बीमारी की ओर साफ़ संकेत नहीं करते। यह भी एक जानकारी है: यह कीट, पोषण की कमी, या ऐसी समस्या हो सकती है जो गाइड में अभी नहीं है।",
  "result.noMatchAdvice":
    "कोई जवाब बदलकर दोबारा जाँचें, नीचे सबसे नज़दीकी मेल देखें, या अपने कृषि विस्तार अधिकारी से पूछें। छेद और कटे किनारे आमतौर पर कीड़ों के कारण होते हैं, बीमारी के नहीं।",
  "result.closest": "सबसे नज़दीकी मेल",
  "result.ranked": "संभावनाएँ क्रम में",
  "result.confidence": "भरोसा",
  "result.confidence.high": "ज़्यादा",
  "result.confidence.moderate": "संभव",
  "result.confidence.low": "कम",
  "result.confidence.weak": "बहुत कम",
  "result.what": "यह क्या है",
  "result.why": "यह क्यों होता है",
  "result.treatment": "इलाज",
  "result.organic": "जैविक और खेती के तरीके",
  "result.chemical": "रासायनिक",
  "result.chemicalNote":
    "सिर्फ़ अपने देश में अनुमत दवाएँ इस्तेमाल करें। लेबल पढ़ें और कटाई से पहले का प्रतीक्षा-काल पालन करें।",
  "result.prevention": "अगली फ़सल के लिए बचाव",
  "result.expert": "विशेषज्ञ से कब सलाह लें",
  "result.disclaimerTitle": "इस जाँच के बारे में",
  "result.disclaimer":
    "लीफवाइज़ सलाह देता है, प्रयोगशाला निदान नहीं। लक्षण मिलते-जुलते होते हैं और भरोसेमंद दिखने वाला मेल भी गलत हो सकता है। अगर यही फ़सल आपकी मुख्य आय है, तो रासायनिक इलाज पर खर्च करने से पहले विस्तार अधिकारी या प्लांट क्लिनिक से पुष्टि करें।",
  "result.holesNote":
    "आपने छेद या कटे किनारे बताए हैं। ये आमतौर पर कीड़ों से होते हैं, बीमारी से नहीं, इसलिए नीचे का मेल कम भरोसेमंद हो सकता है।",
  "result.answers": "आपके जवाब",
  "result.emptyTitle": "पहले पौधा चुनें",
  "result.emptyText":
    "इस पेज के लिए पूरी जाँच चाहिए। इसमें लगभग दो मिनट लगते हैं और कुछ अपलोड नहीं करना पड़ता।",
  "result.emptyCta": "जाँच शुरू करें",
  "result.library": "संदर्भ खोलें",
  "result.pathogen": "कारण",
  "result.notes": "आपका विवरण",

  "library.eyebrow": "संदर्भ",
  "library.title": "पौधे और बीमारियाँ",
  "library.lede":
    "इस गाइड की फ़सलों के लिए सरल भाषा में संदर्भ। फ़सल, बीमारी या लक्षण से खोजें।",
  "library.search": "गाइड में खोजें",
  "library.searchPlaceholder": "जैसे “झुलसा”, “रतुआ”, “मुरझाना”…",
  "library.count": "{count} बीमारियाँ",
  "library.emptyTitle": "इस खोज से कुछ नहीं मिला",
  "library.emptyText": "छोटा शब्द, फ़सल का नाम, या “धब्बे” जैसा लक्षण आज़माएँ।",
  "library.diagnose": "इस पौधे की जाँच करें",
  "library.symptoms": "आम लक्षण",
  "library.treatment": "इलाज और बचाव",
  "library.organic": "जैविक",
  "library.chemical": "रासायनिक",
  "library.prevention": "बचाव",

  "severity.mild": "हल्का",
  "severity.moderate": "मध्यम",
  "severity.serious": "गंभीर",

  "type.fungal": "कवक",
  "type.bacterial": "जीवाणु",
  "type.viral": "विषाणु",
  "type.oomycete": "जल-फफूंद",

  "footer.note": "आम फ़सल बीमारियों के लिए लक्षण-आधारित फ़ील्ड गाइड।",
  "footer.disclaimer":
    "केवल सलाह। गंभीर नुकसान की पुष्टि स्थानीय विस्तार अधिकारी या प्लांट क्लिनिक से करें।",
};

const DICTIONARIES: Record<Lang, Dict> = { en, hi };

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: keyof Dict, vars?: Record<string, string | number>) => string;
  L: (value: Localized | undefined) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "leafwise.lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "hi") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be blocked; the session still works */
    }
  }, []);

  const value = useMemo<I18nValue>(() => {
    const dict = DICTIONARIES[lang];
    return {
      lang,
      setLang,
      t: (key, vars) => {
        let text = dict[key];
        if (vars) {
          for (const [name, replacement] of Object.entries(vars)) {
            text = text.replace(`{${name}}`, String(replacement));
          }
        }
        return text;
      },
      L: (localized) => (localized ? localized[lang] : ""),
    };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside LanguageProvider");
  return value;
}
