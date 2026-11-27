export type Language = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
}

export type PlantPart = "leaves" | "stem" | "fruit" | "roots";

export type SymptomAppearance =
  | "spots"
  | "yellowing"
  | "wilting"
  | "powdery_coating"
  | "curling"
  | "holes";

export type SymptomColor =
  | "brown"
  | "yellow"
  | "black"
  | "white_gray"
  | "orange_rust"
  | "green_mottled";

export type SpreadSpeed = "slow" | "moderate" | "fast";

export type RecentCondition =
  | "humid_rainy"
  | "cool_damp"
  | "hot_dry"
  | "overwatered"
  | "normal";

export type DiseaseCategory = "fungal" | "bacterial" | "viral" | "pest";

export interface PlantInfo {
  id: string;
  name: LocalizedText;
  scientificName: string;
  note?: LocalizedText;
}

export interface DiseaseSymptoms {
  parts: PlantPart[];
  appearances: SymptomAppearance[];
  colors: SymptomColor[];
  spreadSpeed: SpreadSpeed[];
  conditions: RecentCondition[];
  keywords: LocalizedList;
}

export interface DiseaseRecord {
  id: string;
  name: LocalizedText;
  scientificName: string;
  category: DiseaseCategory;
  symptoms: DiseaseSymptoms;
  overview: LocalizedText;
  treatments: {
    organic: LocalizedList;
    chemical: LocalizedList;
  };
  prevention: LocalizedList;
  seekExpertHelp: LocalizedText;
}

export interface PlantDiseaseCatalog {
  plant: PlantInfo;
  diseases: DiseaseRecord[];
}

export interface DiseaseWithPlant extends DiseaseRecord {
  plant: PlantInfo;
}

export interface SymptomInput {
  plantId: string;
  parts: PlantPart[];
  appearances: SymptomAppearance[];
  colors: SymptomColor[];
  spreadSpeed?: SpreadSpeed;
  conditions: RecentCondition[];
  notes?: string;
}

export type ConfidenceLevel = "high" | "moderate" | "low";

export interface MatchedSignals {
  parts: PlantPart[];
  appearances: SymptomAppearance[];
  colors: SymptomColor[];
  spreadMatched: boolean;
  conditions: RecentCondition[];
  keywords: string[];
}

export interface DiagnosisMatch {
  disease: DiseaseWithPlant;
  score: number;
  confidence: ConfidenceLevel;
  matched: MatchedSignals;
}

export interface DiagnosisResult {
  status: "matched" | "no_confident_match" | "empty";
  plant?: PlantInfo;
  matches: DiagnosisMatch[];
}
