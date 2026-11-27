import type {
  PlantPart,
  RecentCondition,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColor,
  SymptomInput,
} from "./types";

const VALID_PARTS: readonly PlantPart[] = ["leaves", "stem", "fruit", "roots"];
const VALID_APPEARANCES: readonly SymptomAppearance[] = [
  "spots",
  "yellowing",
  "wilting",
  "powdery_coating",
  "curling",
  "holes",
];
const VALID_COLORS: readonly SymptomColor[] = [
  "brown",
  "yellow",
  "black",
  "white_gray",
  "orange_rust",
  "green_mottled",
];
const VALID_SPEEDS: readonly SpreadSpeed[] = ["slow", "moderate", "fast"];
const VALID_CONDITIONS: readonly RecentCondition[] = [
  "humid_rainy",
  "cool_damp",
  "hot_dry",
  "overwatered",
  "normal",
];

function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function parseList<T extends string>(
  raw: string | string[] | undefined,
  allowed: readonly T[],
): T[] {
  const str = firstParam(raw);
  if (!str) return [];
  const allowedSet = new Set<string>(allowed);
  return str
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is T => allowedSet.has(item));
}

export function parseSymptomParams(
  searchParams: Record<string, string | string[] | undefined>,
): SymptomInput {
  const plantId = firstParam(searchParams.plant).trim();
  const speedRaw = firstParam(searchParams.speed).trim();
  const spreadSpeed = VALID_SPEEDS.includes(speedRaw as SpreadSpeed)
    ? (speedRaw as SpreadSpeed)
    : undefined;

  return {
    plantId,
    parts: parseList(searchParams.parts, VALID_PARTS),
    appearances: parseList(searchParams.appearances, VALID_APPEARANCES),
    colors: parseList(searchParams.colors, VALID_COLORS),
    spreadSpeed,
    conditions: parseList(searchParams.conditions, VALID_CONDITIONS),
    notes: firstParam(searchParams.notes).slice(0, 500),
  };
}
