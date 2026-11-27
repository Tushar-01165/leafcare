import { getDiseases, getPlant } from "./data";
import type {
  DiagnosisInput,
  DiagnosisMatch,
  DiagnosisResult,
  Disease,
  MatchConfidence,
  SymptomAppearance,
  SymptomColour,
  SymptomLocation,
} from "./types";

/**
 * Weights are intentionally top-heavy on what the eye sees first.
 * Keeping them here (and the function signature stable) means the whole
 * matcher can be replaced by an LLM/ML backend later without touching the UI.
 */
const WEIGHTS = {
  locations: 3,
  appearance: 4,
  colours: 2,
  spread: 1.5,
  weather: 2,
  watering: 1,
} as const;

type Scored = { score: number; confidence: MatchConfidence };

function f1(selected: readonly string[], known: readonly string[]): number | null {
  if (selected.length === 0) return null;
  const matched = selected.filter((value) => known.includes(value)).length;
  if (matched === 0) return 0;
  const precision = matched / selected.length;
  const recall = matched / known.length;
  return (2 * precision * recall) / (precision + recall);
}

/** Free-text hints only nudge the score; they never drive the diagnosis. */
type NoteHint = {
  terms: string[];
  field: "locations" | "appearance" | "colours" | "weather";
  value: string;
};

const NOTE_HINTS: NoteHint[] = [
  { terms: ["spot", "spots", "blotch", "धब्बा", "धब्बे", "dhabbe", "dhabba"], field: "appearance", value: "spots" },
  { terms: ["yellow", "पीला", "पीली", "पीलापन", "peela", "peeli"], field: "appearance", value: "yellowing" },
  { terms: ["wilt", "wilting", "droop", "मुरझा", "मुरझाना", "murjha"], field: "appearance", value: "wilting" },
  { terms: ["powder", "powdery", "white dust", "पाउडर", "सफ़ेद परत"], field: "appearance", value: "powder" },
  { terms: ["curl", "curling", "मुड़", "मुड़ी"], field: "appearance", value: "curling" },
  { terms: ["hole", "holes", "chewed", "छेद", "कीड़ा", "kida"], field: "appearance", value: "holes" },
  { terms: ["black", "काला", "काली"], field: "colours", value: "black" },
  { terms: ["brown", "भूरा", "भूरे"], field: "colours", value: "brown" },
  { terms: ["orange", "rust", "नारंगी", "जंग"], field: "colours", value: "orange" },
  { terms: ["grey", "gray", "धूसर", "भूसी"], field: "colours", value: "grey" },
  { terms: ["stem", "तना", "तने"], field: "locations", value: "stem" },
  { terms: ["root", "roots", "tuber", "जड़", "कंद"], field: "locations", value: "roots" },
  { terms: ["fruit", "फल", "बाली", "भुट्टा"], field: "locations", value: "fruit" },
  { terms: ["rain", "wet", "बारिश", "नमी", "गीलापन"], field: "weather", value: "cool-wet" },
  { terms: ["humid", "मगर", "उमस"], field: "weather", value: "warm-humid" },
];

function noteBonus(disease: Disease, notes: string): number {
  if (!notes.trim()) return 0;
  const text = notes.toLowerCase();
  let hits = 0;
  for (const hint of NOTE_HINTS) {
    if (!hint.terms.some((term) => text.includes(term.toLowerCase()))) continue;
    const values = disease.symptoms[hint.field] as readonly string[];
    if (values.includes(hint.value)) hits += 1;
  }
  return Math.min(hits * 0.025, 0.075);
}

function confidenceFor(score: number): MatchConfidence {
  if (score >= 0.62) return "high";
  if (score >= 0.42) return "moderate";
  if (score >= 0.24) return "low";
  return "weak";
}

function scoreDisease(disease: Disease, input: DiagnosisInput): Scored {
  let earned = 0;
  let available = 0;

  const fields: Array<{
    weight: number;
    selected: readonly string[];
    known: readonly string[];
  }> = [
    { weight: WEIGHTS.locations, selected: input.locations, known: disease.symptoms.locations },
    { weight: WEIGHTS.appearance, selected: input.appearance, known: disease.symptoms.appearance },
    { weight: WEIGHTS.colours, selected: input.colours, known: disease.symptoms.colours },
    {
      weight: WEIGHTS.spread,
      selected: input.spread ? [input.spread] : [],
      known: [disease.symptoms.spread],
    },
    { weight: WEIGHTS.weather, selected: input.weather, known: disease.symptoms.weather },
    { weight: WEIGHTS.watering, selected: input.watering, known: disease.symptoms.watering },
  ];

  for (const field of fields) {
    const fieldScore = f1(field.selected, field.known);
    if (fieldScore === null) continue;
    earned += field.weight * fieldScore;
    available += field.weight;
  }

  let score = available > 0 ? earned / available : 0;

  // A disease that does not touch any selected plant part is a weaker explanation.
  if (input.locations.length > 0) {
    const locationMatch = input.locations.some((location: SymptomLocation) =>
      disease.symptoms.locations.includes(location),
    );
    if (!locationMatch) score *= 0.55;
  }

  score = Math.min(1, score + noteBonus(disease, input.notes));
  return { score, confidence: confidenceFor(score) };
}

export function diagnose(input: DiagnosisInput): DiagnosisResult {
  const plant = getPlant(input.plantId);
  const diseases = getDiseases(input.plantId);

  if (!plant || diseases.length === 0) {
    return { plant, matches: [], confident: false, input };
  }

  const scored = diseases
    .map((disease) => {
      const result = scoreDisease(disease, input);
      return { disease, ...result } satisfies DiagnosisMatch;
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const confident = scored.length > 0 && scored[0].score >= 0.4;

  return { plant, matches: scored, confident, input };
}

export type { SymptomAppearance, SymptomColour };
