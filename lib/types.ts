export type Lang = "en" | "hi";

export type Localized = { en: string; hi: string };

export type SymptomLocation = "leaves" | "stem" | "fruit" | "roots";
export type SymptomAppearance =
  | "spots"
  | "yellowing"
  | "wilting"
  | "powder"
  | "curling"
  | "holes";
export type SymptomColour = "brown" | "black" | "yellow" | "white" | "orange" | "grey";
export type SpreadSpeed = "slow" | "moderate" | "fast";
export type WeatherCondition = "cool-wet" | "warm-humid" | "hot-dry" | "mild";
export type WateringPractice = "overhead" | "base" | "rain-fed" | "irregular";

export type DiseaseSymptoms = {
  locations: SymptomLocation[];
  appearance: SymptomAppearance[];
  colours: SymptomColour[];
  spread: SpreadSpeed;
  weather: WeatherCondition[];
  watering: WateringPractice[];
};

export type DiseaseType = "fungal" | "bacterial" | "viral" | "oomycete";
export type Severity = "mild" | "moderate" | "serious";

export type Disease = {
  id: string;
  name: Localized;
  pathogen: Localized;
  type: DiseaseType;
  severity: Severity;
  summary: Localized;
  causes: Localized;
  symptoms: DiseaseSymptoms;
  treatment: {
    organic: Localized[];
    chemical: Localized[];
  };
  prevention: Localized[];
  expertHelp: Localized;
};

export type Plant = {
  id: string;
  name: Localized;
  scientificName: string;
  family: Localized;
  intro: Localized;
};

export type PlantFile = {
  plant: Plant;
  diseases: Disease[];
};

export type DiagnosisInput = {
  plantId: string;
  locations: SymptomLocation[];
  appearance: SymptomAppearance[];
  colours: SymptomColour[];
  spread: SpreadSpeed | null;
  weather: WeatherCondition[];
  watering: WateringPractice[];
  notes: string;
};

export type MatchConfidence = "high" | "moderate" | "low" | "weak";

export type DiagnosisMatch = {
  disease: Disease;
  /** Normalised 0–1 score. */
  score: number;
  confidence: MatchConfidence;
};

export type DiagnosisResult = {
  plant: Plant | null;
  matches: DiagnosisMatch[];
  confident: boolean;
  input: DiagnosisInput;
};

export type Option<T extends string> = {
  value: T;
  label: Localized;
  hint?: Localized;
};
