import type {
  Option,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColour,
  SymptomLocation,
  WateringPractice,
  WeatherCondition,
} from "./types";

export const LOCATION_OPTIONS: Option<SymptomLocation>[] = [
  { value: "leaves", label: { en: "Leaves", hi: "पत्तियाँ" } },
  { value: "stem", label: { en: "Stem", hi: "तना" } },
  { value: "fruit", label: { en: "Fruit or grain head", hi: "फल / बाली" } },
  { value: "roots", label: { en: "Roots or tubers", hi: "जड़ें / कंद" } },
];

export const APPEARANCE_OPTIONS: Option<SymptomAppearance>[] = [
  {
    value: "spots",
    label: { en: "Spots or patches", hi: "धब्बे या फफोले" },
    hint: {
      en: "Rings, dark centres, or greasy-looking edges all count.",
      hi: "छल्लेदार धब्बे, गहरे केंद्र या पानी जैसे किनारे भी शामिल हैं।",
    },
  },
  {
    value: "yellowing",
    label: { en: "Yellowing", hi: "पीलापन" },
    hint: {
      en: "Yellow leaves, yellow streaks, or the tip going pale.",
      hi: "पीली पत्तियाँ, पीली धारियाँ या सिरे से रंग उड़ना।",
    },
  },
  { value: "wilting", label: { en: "Wilting or drooping", hi: "मुरझाना या लटकना" } },
  {
    value: "powder",
    label: { en: "Powdery or dusty coating", hi: "पाउडर जैसी परत" },
    hint: {
      en: "White, grey or rust-coloured dust sitting on the surface.",
      hi: "सतह पर सफ़ेद, धूसर या जंग जैसा पाउडर।",
    },
  },
  { value: "curling", label: { en: "Curling or misshapen", hi: "मुड़ना या विकृत होना" } },
  {
    value: "holes",
    label: { en: "Holes or chewed edges", hi: "छेद या कटे किनारे" },
    hint: {
      en: "Usually insects rather than disease, but tell us anyway.",
      hi: "अक्सर यह कीड़ों का काम होता है, फिर भी बताइए।",
    },
  },
];

export const COLOUR_OPTIONS: Option<SymptomColour>[] = [
  { value: "brown", label: { en: "Brown", hi: "भूरा" } },
  { value: "black", label: { en: "Black", hi: "काला" } },
  { value: "yellow", label: { en: "Yellow", hi: "पीला" } },
  { value: "white", label: { en: "White", hi: "सफ़ेद" } },
  { value: "orange", label: { en: "Orange / rust", hi: "नारंगी / जंग" } },
  { value: "grey", label: { en: "Grey", hi: "धूसर" } },
];

export const SPREAD_OPTIONS: Option<SpreadSpeed>[] = [
  { value: "slow", label: { en: "Slowly, over weeks", hi: "धीरे-धीरे, हफ़्तों में" } },
  { value: "moderate", label: { en: "Over several days", hi: "कुछ दिनों में" } },
  { value: "fast", label: { en: "Fast — overnight or a day or two", hi: "रातों-रात या एक-दो दिन में" } },
];

export const WEATHER_OPTIONS: Option<WeatherCondition>[] = [
  { value: "cool-wet", label: { en: "Cool and wet", hi: "ठंडा और नम" } },
  { value: "warm-humid", label: { en: "Warm and humid", hi: "गर्म और उमस भरा" } },
  { value: "hot-dry", label: { en: "Hot and dry", hi: "गर्म और सूखा" } },
  { value: "mild", label: { en: "Mild — no extremes", hi: "सामान्य, कोई चरम नहीं" } },
];

export const WATERING_OPTIONS: Option<WateringPractice>[] = [
  { value: "overhead", label: { en: "Over the top, so leaves get wet", hi: "ऊपर से — पत्तियाँ भीगती हैं" } },
  { value: "base", label: { en: "At the base, on the soil", hi: "जड़ के पास, मिट्टी पर" } },
  { value: "rain-fed", label: { en: "Only rain", hi: "सिर्फ़ बारिश" } },
  { value: "irregular", label: { en: "Irregular — very wet, then dry", hi: "अनियमित — कभी बहुत गीला, कभी सूखा" } },
];

export function labelsOf<T extends string>(options: Option<T>[], values: T[], lang: "en" | "hi") {
  return values.map((value) => {
    const found = options.find((option) => option.value === value);
    return found ? found.label[lang] : value;
  });
}
