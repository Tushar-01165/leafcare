import maize from "@/data/diseases/maize.json";
import potato from "@/data/diseases/potato.json";
import rice from "@/data/diseases/rice.json";
import tomato from "@/data/diseases/tomato.json";
import wheat from "@/data/diseases/wheat.json";
import type { Disease, Plant, PlantFile } from "./types";

const FILES = [tomato, potato, rice, wheat, maize] as unknown as PlantFile[];

export const plantFiles: PlantFile[] = FILES;

export const plants: Plant[] = FILES.map((file) => file.plant);

export function getPlantFile(plantId: string): PlantFile | undefined {
  return FILES.find((file) => file.plant.id === plantId);
}

export function getPlant(plantId: string): Plant | null {
  return getPlantFile(plantId)?.plant ?? null;
}

export function getDiseases(plantId: string): Disease[] {
  return getPlantFile(plantId)?.diseases ?? [];
}

export function diseaseCount(): number {
  return FILES.reduce((total, file) => total + file.diseases.length, 0);
}
