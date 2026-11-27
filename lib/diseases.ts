import fs from "node:fs";
import path from "node:path";
import type {
  DiseaseWithPlant,
  PlantDiseaseCatalog,
  PlantInfo,
} from "./types";

const DISEASES_DIR = path.join(process.cwd(), "data", "diseases");

function isValidCatalog(data: unknown): data is PlantDiseaseCatalog {
  if (!data || typeof data !== "object") return false;
  const record = data as Partial<PlantDiseaseCatalog>;
  return Boolean(
    record.plant &&
      typeof record.plant.id === "string" &&
      record.plant.name?.en &&
      record.plant.name?.hi &&
      Array.isArray(record.diseases),
  );
}

/**
 * Reads all plant disease JSON files from /data/diseases/*.json.
 * Adding a new <plant>.json file registers it automatically with no code edits.
 */
export function loadCatalog(): PlantDiseaseCatalog[] {
  if (!fs.existsSync(DISEASES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(DISEASES_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort();

  const catalogs: PlantDiseaseCatalog[] = [];

  for (const file of files) {
    try {
      const fullPath = path.join(DISEASES_DIR, file);
      const raw = fs.readFileSync(fullPath, "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (isValidCatalog(parsed)) {
        catalogs.push(parsed);
      }
    } catch {
      // Skip malformed JSON files instead of crashing the whole guide
    }
  }

  return catalogs.sort((a, b) => a.plant.name.en.localeCompare(b.plant.name.en));
}

export function loadAllPlants(): PlantInfo[] {
  return loadCatalog().map((entry) => entry.plant);
}

export function loadPlantCatalog(plantId: string): PlantDiseaseCatalog | undefined {
  return loadCatalog().find((entry) => entry.plant.id === plantId);
}

export function loadAllDiseases(): DiseaseWithPlant[] {
  return loadCatalog().flatMap((entry) =>
    entry.diseases.map((disease) => ({
      ...disease,
      plant: entry.plant,
    })),
  );
}
