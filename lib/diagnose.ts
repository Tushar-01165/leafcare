import type {
  ConfidenceLevel,
  DiagnosisMatch,
  DiagnosisResult,
  DiseaseRecord,
  PlantDiseaseCatalog,
  SpreadSpeed,
  SymptomInput,
} from "./types";

const WEIGHTS = {
  parts: 22,
  appearances: 36,
  colors: 18,
  spreadSpeed: 8,
  conditions: 10,
  keywords: 16,
} as const;

const MIN_ANSWERED_WEIGHT = 45;
const MIN_CANDIDATE_SCORE = 22;
const CONFIDENT_TOP_SCORE = 32;

function isAdjacentSpread(a: SpreadSpeed, b: SpreadSpeed): boolean {
  return (
    (a === "slow" && b === "moderate") ||
    (a === "moderate" && (b === "slow" || b === "fast")) ||
    (a === "fast" && b === "moderate")
  );
}

function matchKeywords(notes: string, disease: DiseaseRecord): string[] {
  const normalizedNotes = notes.trim().toLowerCase();
  if (!normalizedNotes) return [];

  const pool = [
    ...disease.symptoms.keywords.en,
    ...disease.symptoms.keywords.hi,
    disease.name.en,
    disease.name.hi,
  ];

  const matched = new Set<string>();
  for (const term of pool) {
    const clean = term.trim().toLowerCase();
    if (clean.length >= 2 && normalizedNotes.includes(clean)) {
      matched.add(term);
    }
  }

  return Array.from(matched);
}

function toConfidence(score: number): ConfidenceLevel {
  if (score >= 65) return "high";
  if (score >= 40) return "moderate";
  return "low";
}

function scoreDisease(
  input: SymptomInput,
  disease: DiseaseRecord,
): { score: number; matched: DiagnosisMatch["matched"] } {
  let earned = 0;
  let possible = 0;

  const matchedParts = input.parts.filter((part) =>
    disease.symptoms.parts.includes(part),
  );
  if (input.parts.length > 0) {
    possible += WEIGHTS.parts;
    earned += (matchedParts.length / input.parts.length) * WEIGHTS.parts;
  }

  const matchedAppearances = input.appearances.filter((appearance) =>
    disease.symptoms.appearances.includes(appearance),
  );
  if (input.appearances.length > 0) {
    possible += WEIGHTS.appearances;
    earned +=
      (matchedAppearances.length / input.appearances.length) *
      WEIGHTS.appearances;
  }

  const matchedColors = input.colors.filter((color) =>
    disease.symptoms.colors.includes(color),
  );
  if (input.colors.length > 0) {
    possible += WEIGHTS.colors;
    earned += (matchedColors.length / input.colors.length) * WEIGHTS.colors;
  }

  let spreadMatched = false;
  if (input.spreadSpeed) {
    possible += WEIGHTS.spreadSpeed;
    if (disease.symptoms.spreadSpeed.includes(input.spreadSpeed)) {
      spreadMatched = true;
      earned += WEIGHTS.spreadSpeed;
    } else if (
      disease.symptoms.spreadSpeed.some((s) =>
        isAdjacentSpread(s, input.spreadSpeed!),
      )
    ) {
      earned += 3;
    }
  }

  const matchedConditions = input.conditions.filter((cond) =>
    disease.symptoms.conditions.includes(cond),
  );
  if (input.conditions.length > 0) {
    possible += WEIGHTS.conditions;
    earned +=
      (matchedConditions.length / input.conditions.length) * WEIGHTS.conditions;
  }

  const matchedKeywords = input.notes
    ? matchKeywords(input.notes, disease)
    : [];
  if (input.notes && input.notes.trim().length > 0) {
    possible += WEIGHTS.keywords;
    earned += Math.min(WEIGHTS.keywords, matchedKeywords.length * 6);
  }

  // Penalize diseases that miss every visual symptom the user explicitly picked
  const appearanceMismatch =
    input.appearances.length > 0 &&
    matchedAppearances.length === 0 &&
    matchedKeywords.length === 0;

  if (appearanceMismatch) {
    earned *= 0.45;
  }

  const denominator = Math.max(MIN_ANSWERED_WEIGHT, possible);
  const rawScore = (earned / denominator) * 100;
  const score = Math.round(Math.min(98, Math.max(0, rawScore)));

  return {
    score,
    matched: {
      parts: matchedParts,
      appearances: matchedAppearances,
      colors: matchedColors,
      spreadMatched,
      conditions: matchedConditions,
      keywords: matchedKeywords,
    },
  };
}

/**
 * Single diagnosis entry point.
 * Kept isolated from UI components so it can later be replaced by an LLM or ML
 * classifier without changing routes or views.
 */
export function diagnose(
  input: SymptomInput,
  catalog: PlantDiseaseCatalog[],
): DiagnosisResult {
  const plantEntry = catalog.find((entry) => entry.plant.id === input.plantId);
  if (!plantEntry) {
    return { status: "empty", matches: [] };
  }

  const hasAnySymptom =
    input.parts.length > 0 ||
    input.appearances.length > 0 ||
    input.colors.length > 0 ||
    Boolean(input.spreadSpeed) ||
    input.conditions.length > 0 ||
    Boolean(input.notes && input.notes.trim().length > 0);

  if (!hasAnySymptom) {
    return {
      status: "empty",
      plant: plantEntry.plant,
      matches: [],
    };
  }

  const ranked: DiagnosisMatch[] = plantEntry.diseases
    .map((disease) => {
      const { score, matched } = scoreDisease(input, disease);
      return {
        disease: { ...disease, plant: plantEntry.plant },
        score,
        confidence: toConfidence(score),
        matched,
      };
    })
    .filter((item) => item.score >= MIN_CANDIDATE_SCORE)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        b.matched.appearances.length - a.matched.appearances.length ||
        b.matched.parts.length - a.matched.parts.length
      );
    })
    .slice(0, 3);

  if (ranked.length === 0 || ranked[0].score < CONFIDENT_TOP_SCORE) {
    return {
      status: "no_confident_match",
      plant: plantEntry.plant,
      matches: ranked,
    };
  }

  return {
    status: "matched",
    plant: plantEntry.plant,
    matches: ranked,
  };
}
