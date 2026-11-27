import type {
  ConfidenceLevel,
  DiseaseCategory,
  Language,
  LocalizedList,
  LocalizedText,
  PlantPart,
  RecentCondition,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColor,
} from "./types";

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}

export function tList(list: LocalizedList, lang: Language): string[] {
  return list[lang]?.length ? list[lang] : list.en;
}

export const UI_COPY = {
  brand: {
    name: { en: "Leafwise", hi: "लीफवाइज़" },
    tagline: {
      en: "Field guide for crop symptoms",
      hi: "फसल रोग लक्षण मार्गदर्शिका",
    },
  },
  nav: {
    home: { en: "Home", hi: "होम" },
    diagnose: { en: "Diagnose", hi: "जाँच करें" },
    library: { en: "Library", hi: "रोग पुस्तिका" },
    langLabel: { en: "Language", hi: "भाषा" },
  },
  home: {
    eyebrow: {
      en: "Symptom-only crop guide",
      hi: "केवल लक्षणों पर आधारित फसल जाँच",
    },
    headline: {
      en: "Identify what is troubling your crop, without uploading a photo.",
      hi: "बिना फोटो अपलोड किए, लक्षण चुनकर अपनी फसल की बीमारी पहचानें।",
    },
    howItWorks: {
      en: "Pick your crop, answer four short questions about what you see in the field, and get ranked matches with organic and chemical care steps.",
      hi: "अपनी फसल चुनें, खेत में दिख रहे लक्षणों से जुड़े चार छोटे सवालों के जवाब दें, और जैविक व रासायनिक उपचार के साथ संभावित रोगों की जानकारी पाएँ।",
    },
    startCta: {
      en: "Start diagnosis",
      hi: "रोग जाँच शुरू करें",
    },
    browseCta: {
      en: "Browse disease library",
      hi: "रोग पुस्तिका देखें",
    },
    stepsNote: {
      en: "Covers tomato, potato, rice, wheat, and chili in English and Hindi.",
      hi: "टमाटर, आलू, धान, गेहूँ और मिर्च के लिए अंग्रेज़ी और हिन्दी में उपलब्ध।",
    },
  },
  diagnose: {
    title: { en: "Symptom Check", hi: "लक्षण जाँच" },
    stepOf: { en: "Step", hi: "चरण" },
    of: { en: "of", hi: "में से" },
    back: { en: "Back", hi: "पीछे" },
    next: { en: "Continue", hi: "आगे बढ़ें" },
    submit: { en: "See diagnosis", hi: "परिणाम देखें" },
    optional: { en: "Optional", hi: "वैकल्पिक" },
    selectMultiple: {
      en: "Select all that apply",
      hi: "जो भी दिख रहा हो, वे सभी चुनें",
    },
    selectOne: {
      en: "Choose one",
      hi: "एक विकल्प चुनें",
    },
    validationPlant: {
      en: "Please choose a crop to continue.",
      hi: "आगे बढ़ने के लिए कृपया एक फसल चुनें।",
    },
    validationSymptom: {
      en: "Please pick at least one symptom or add a short note before viewing results.",
      hi: "परिणाम देखने से पहले कम से कम एक लक्षण चुनें या संक्षिप्त विवरण लिखें।",
    },
    steps: {
      plant: {
        title: {
          en: "Which plant are you checking?",
          hi: "आप किस फसल की जाँच कर रहे हैं?",
        },
        subtitle: {
          en: "Choose the crop showing signs of stress or disease.",
          hi: "वह फसल चुनें जिसमें रोग या तनाव के लक्षण दिख रहे हैं।",
        },
      },
      parts: {
        title: {
          en: "Where do the symptoms appear?",
          hi: "लक्षण पौधे के किस हिस्से पर दिख रहे हैं?",
        },
        subtitle: {
          en: "Look closely at old lower leaves, stems, fruits or grain heads, and the base.",
          hi: "नीचे की पुरानी पत्तियों, तने, फल या बाली और जड़ के पास ध्यान से देखें।",
        },
      },
      appearances: {
        title: {
          en: "What does the damage look like?",
          hi: "नुकसान देखने में कैसा लग रहा है?",
        },
        subtitle: {
          en: "Pick the main visual signs you notice on affected parts.",
          hi: "प्रभावित हिस्सों पर दिखने वाले मुख्य लक्षण चुनें।",
        },
      },
      details: {
        title: {
          en: "Colour, spread speed, and recent weather",
          hi: "रंग, फैलने की गति और हाल का मौसम",
        },
        subtitle: {
          en: "These clues help tell similar-looking spots apart.",
          hi: "ये संकेत मिलते-जुलते धब्बों में सही अंतर करने में मदद करते हैं।",
        },
        colorsLabel: { en: "Main colour seen", hi: "मुख्य रंग" },
        speedLabel: { en: "How fast is it spreading?", hi: "यह कितनी तेजी से फैल रहा है?" },
        weatherLabel: {
          en: "Recent weather or watering",
          hi: "हाल का मौसम या सिंचाई स्थिति",
        },
      },
      notes: {
        title: {
          en: "Anything else in your own words?",
          hi: "अपने शब्दों में कुछ और जोड़ना चाहेंगे?",
        },
        subtitle: {
          en: "Describe patterns like concentric rings, white fuzz underneath, insects, or smell.",
          hi: "जैसे गोल छल्ले, पत्ती के नीचे सफेद परत, सफेद मक्खी या कोई गंध आदि लिख सकते हैं।",
        },
        placeholder: {
          en: "Example: Dark rings on lower leaves after three days of rain...",
          hi: "उदाहरण: तीन दिन की बारिश के बाद नीचे की पत्तियों पर भूरे गोल धब्बे...",
        },
      },
    },
  },
  options: {
    parts: {
      leaves: { en: "Leaves", hi: "पत्तियाँ" },
      stem: { en: "Stem or sheath", hi: "तना या आवरण" },
      fruit: { en: "Fruit, pod, or grain head", hi: "फल, फली या बाली" },
      roots: { en: "Roots or tubers", hi: "जड़ या कंद" },
    } satisfies Record<PlantPart, LocalizedText>,
    appearances: {
      spots: { en: "Spots or lesions", hi: "धब्बे या दाग" },
      yellowing: { en: "Yellowing", hi: "पीलापन" },
      wilting: { en: "Wilting or drooping", hi: "मुरझाना या झुकना" },
      powdery_coating: { en: "Powdery or dusty coating", hi: "पाउडर जैसी परत" },
      curling: { en: "Curling or puckering", hi: "पत्ती मुड़ना या सिकुड़ना" },
      holes: { en: "Holes or shot-holes", hi: "छेद या कटे निशान" },
    } satisfies Record<SymptomAppearance, LocalizedText>,
    colors: {
      brown: { en: "Brown", hi: "भूरा" },
      yellow: { en: "Yellow", hi: "पीला" },
      black: { en: "Black or dark", hi: "काला या गहरा" },
      white_gray: { en: "White or gray", hi: "सफेद या राख जैसा" },
      orange_rust: { en: "Orange or rust", hi: "नारंगी या रतुआ रंग" },
      green_mottled: { en: "Patchy green", hi: "चितकबरा हरा" },
    } satisfies Record<SymptomColor, LocalizedText>,
    spreadSpeed: {
      slow: { en: "Slow (over weeks)", hi: "धीमा (हफ्तों में)" },
      moderate: { en: "Moderate (few days)", hi: "मध्यम (कुछ दिनों में)" },
      fast: { en: "Fast (1–2 days)", hi: "तेज (1–2 दिनों में)" },
    } satisfies Record<SpreadSpeed, LocalizedText>,
    conditions: {
      humid_rainy: { en: "Humid or rainy", hi: "नमी या बारिश" },
      cool_damp: { en: "Cool & foggy/damp", hi: "ठंडा और कोहरा" },
      hot_dry: { en: "Hot & dry", hi: "गर्म और सूखा" },
      overwatered: { en: "Waterlogged / heavy irrigation", hi: "जलभराव / अधिक पानी" },
      normal: { en: "Normal weather", hi: "सामान्य मौसम" },
    } satisfies Record<RecentCondition, LocalizedText>,
  },
  result: {
    heading: { en: "Diagnosis Assessment", hi: "रोग आकलन परिणाम" },
    topMatches: { en: "Top likely matches", hi: "सबसे संभावित रोग" },
    bestMatch: { en: "Best match", hi: "सबसे सटीक मिलान" },
    viewingDetails: { en: "Showing care guide for", hi: "उपचार विवरण प्रदर्शित:" },
    confidenceLabel: { en: "confidence", hi: "संभावना" },
    confidence: {
      high: { en: "High", hi: "उच्च" },
      moderate: { en: "Moderate", hi: "मध्यम" },
      low: { en: "Low", hi: "कम" },
    } satisfies Record<ConfidenceLevel, LocalizedText>,
    category: {
      fungal: { en: "Fungal", hi: "फफूंद जनित" },
      bacterial: { en: "Bacterial", hi: "जीवाणु जनित" },
      viral: { en: "Viral / Vector", hi: "वायरस / कीट वाहक" },
      pest: { en: "Pest complex", hi: "कीट प्रकोप" },
    } satisfies Record<DiseaseCategory, LocalizedText>,
    matchedOn: { en: "Matched symptoms", hi: "मिले हुए लक्षण" },
    overviewTitle: {
      en: "What it is and why it happens",
      hi: "यह क्या है और क्यों होता है",
    },
    treatmentTitle: { en: "Treatment steps", hi: "उपचार के कदम" },
    organicTitle: { en: "Organic & field practices", hi: "जैविक और खेत प्रबंधन" },
    chemicalTitle: { en: "Chemical options", hi: "रासायनिक विकल्प" },
    preventionTitle: { en: "Prevention for next cycle", hi: "रोकथाम के उपाय" },
    expertTitle: { en: "When to seek expert help", hi: "विशेषज्ञ की मदद कब लें" },
    disclaimer: {
      en: "Guidance only: Leafwise matches reported field symptoms against common crop conditions and is not a laboratory diagnosis. Always verify local fungicide/pesticide dosages with an agriculture officer or label before spraying.",
      hi: "केवल मार्गदर्शन के लिए: लीफवाइज़ बताए गए लक्षणों के आधार पर संभावित रोग दिखाता है, यह प्रयोगशाला परीक्षण नहीं है। किसी भी दवा का छिड़काव करने से पहले पैकेट के लेबल या नजदीकी कृषि अधिकारी से सही मात्रा की पुष्टि अवश्य करें।",
    },
    emptyTitle: {
      en: "No symptoms selected yet",
      hi: "अभी कोई लक्षण नहीं चुना गया है",
    },
    emptyBody: {
      en: "Start a short symptom check to compare what you see on your crop against known diseases.",
      hi: "अपनी फसल के लक्षणों की जाँच करने के लिए नीचे दिए बटन से जाँच शुरू करें।",
    },
    noMatchTitle: {
      en: "No confident match found",
      hi: "कोई पक्का मिलान नहीं मिला",
    },
    noMatchBody: {
      en: "Your combination of symptoms did not strongly match the common diseases in our guide for this crop. Nutrient shortages, root damage, or less common pests can look similar.",
      hi: "चुने गए लक्षण इस फसल के सामान्य रोगों से स्पष्ट रूप से मेल नहीं खाते। पोषक तत्वों की कमी, जड़ की समस्या या अन्य कीट भी ऐसे दिख सकते हैं।",
    },
    weakCandidatesNote: {
      en: "Closest possibilities below (low confidence — treat with caution):",
      hi: "नीचे कुछ कम संभावना वाले विकल्प दिए गए हैं (सावधानी से जाँचें):",
    },
    retake: { en: "Check another plant", hi: "नई जाँच करें" },
    adjust: { en: "Edit symptoms", hi: "लक्षण बदलें" },
    browsePlant: { en: "View all diseases for", hi: "इस फसल के सभी रोग देखें:" },
  },
  library: {
    title: { en: "Crop Disease Library", hi: "फसल रोग पुस्तिका" },
    subtitle: {
      en: "Reference notes, symptoms, and treatments for common field crops.",
      hi: "प्रमुख फसलों के सामान्य रोग, उनके लक्षण और उपचार की संदर्भ पुस्तिका।",
    },
    searchPlaceholder: {
      en: "Search disease, symptom, or crop...",
      hi: "रोग, लक्षण या फसल खोजें...",
    },
    allPlants: { en: "All crops", hi: "सभी फसलें" },
    noResults: {
      en: "No diseases matched your search. Try clearing the search box or switching crops.",
      hi: "खोज से कोई रोग नहीं मिला। कृपया खोज शब्द बदलें या सभी फसलें चुनें।",
    },
    affects: { en: "Affects", hi: "प्रभावित भाग" },
    keySigns: { en: "Key signs", hi: "मुख्य लक्षण" },
    readMore: { en: "Open care guide", hi: "उपचार मार्गदर्शिका खोलें" },
    hideGuide: { en: "Hide care guide", hi: "विवरण छिपाएँ" },
    diagnoseThisCrop: {
      en: "Run symptom check",
      hi: "लक्षण जाँच करें",
    },
  },
  footer: {
    note: {
      en: "Leafwise Field Guide — Plain-language crop symptom reference.",
      hi: "लीफवाइज़ क्षेत्र मार्गदर्शिका — सरल भाषा में फसल रोग संदर्भ।",
    },
  },
} as const;
