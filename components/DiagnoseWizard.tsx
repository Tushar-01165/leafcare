"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDashed,
  CircleDot,
  Droplets,
  GitBranch,
  Leaf,
  RotateCcw,
  Sprout,
  Sun,
  Wind,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { UI_COPY, tText } from "@/lib/i18n";
import type {
  PlantInfo,
  PlantPart,
  RecentCondition,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColor,
  SymptomInput,
} from "@/lib/types";

interface DiagnoseWizardProps {
  plants: PlantInfo[];
  initialInput?: Partial<SymptomInput>;
}

const PART_OPTIONS: { id: PlantPart; icon: typeof Leaf }[] = [
  { id: "leaves", icon: Leaf },
  { id: "stem", icon: GitBranch },
  { id: "fruit", icon: CircleDot },
  { id: "roots", icon: Sprout },
];

const APPEARANCE_OPTIONS: { id: SymptomAppearance; icon: typeof CircleDot }[] = [
  { id: "spots", icon: CircleDot },
  { id: "yellowing", icon: Sun },
  { id: "wilting", icon: Droplets },
  { id: "powdery_coating", icon: Wind },
  { id: "curling", icon: RotateCcw },
  { id: "holes", icon: CircleDashed },
];

const COLOR_OPTIONS: { id: SymptomColor; swatchClass: string }[] = [
  { id: "brown", swatchClass: "bg-amber-900" },
  { id: "yellow", swatchClass: "bg-yellow-400" },
  { id: "black", swatchClass: "bg-neutral-800" },
  { id: "white_gray", swatchClass: "bg-stone-300 border border-stone-400" },
  { id: "orange_rust", swatchClass: "bg-orange-600" },
  { id: "green_mottled", swatchClass: "bg-lime-600" },
];

const SPEED_OPTIONS: SpreadSpeed[] = ["slow", "moderate", "fast"];

const CONDITION_OPTIONS: RecentCondition[] = [
  "humid_rainy",
  "cool_damp",
  "hot_dry",
  "overwatered",
  "normal",
];

const TOTAL_STEPS = 5;

function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item)
    ? list.filter((existing) => existing !== item)
    : [...list, item];
}

export function DiagnoseWizard({ plants, initialInput }: DiagnoseWizardProps) {
  const router = useRouter();
  const { lang } = useLanguage();

  const validInitialPlant = plants.some((p) => p.id === initialInput?.plantId)
    ? initialInput?.plantId ?? ""
    : "";

  const [step, setStep] = useState<number>(validInitialPlant ? 1 : 0);
  const [plantId, setPlantId] = useState<string>(validInitialPlant);
  const [parts, setParts] = useState<PlantPart[]>(initialInput?.parts ?? []);
  const [appearances, setAppearances] = useState<SymptomAppearance[]>(
    initialInput?.appearances ?? [],
  );
  const [colors, setColors] = useState<SymptomColor[]>(
    initialInput?.colors ?? [],
  );
  const [spreadSpeed, setSpreadSpeed] = useState<SpreadSpeed | undefined>(
    initialInput?.spreadSpeed,
  );
  const [conditions, setConditions] = useState<RecentCondition[]>(
    initialInput?.conditions ?? [],
  );
  const [notes, setNotes] = useState<string>(initialInput?.notes ?? "");
  const [error, setError] = useState<string>("");

  const progressPct = Math.round(((step + 1) / TOTAL_STEPS) * 100);

  const handleNext = () => {
    setError("");
    if (step === 0 && !plantId) {
      setError(tText(UI_COPY.diagnose.validationPlant, lang));
      return;
    }
    if (step < TOTAL_STEPS - 1) {
      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setError("");
    if (step > 0) {
      setStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!plantId) {
      setStep(0);
      setError(tText(UI_COPY.diagnose.validationPlant, lang));
      return;
    }

    const hasAnySymptom =
      parts.length > 0 ||
      appearances.length > 0 ||
      colors.length > 0 ||
      Boolean(spreadSpeed) ||
      conditions.length > 0 ||
      notes.trim().length > 0;

    if (!hasAnySymptom) {
      setError(tText(UI_COPY.diagnose.validationSymptom, lang));
      return;
    }

    const params = new URLSearchParams();
    params.set("plant", plantId);
    if (parts.length > 0) params.set("parts", parts.join(","));
    if (appearances.length > 0) params.set("appearances", appearances.join(","));
    if (colors.length > 0) params.set("colors", colors.join(","));
    if (spreadSpeed) params.set("speed", spreadSpeed);
    if (conditions.length > 0) params.set("conditions", conditions.join(","));
    if (notes.trim()) params.set("notes", notes.trim());

    router.push(`/result?${params.toString()}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-medium text-ink-muted mb-2">
          <span>{tText(UI_COPY.diagnose.title, lang)}</span>
          <span>
            {tText(UI_COPY.diagnose.stepOf, lang)} {step + 1}{" "}
            {tText(UI_COPY.diagnose.of, lang)} {TOTAL_STEPS}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          className="h-1.5 w-full rounded-full bg-paper-muted overflow-hidden"
        >
          <div
            className="h-full bg-forest transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-border bg-paper p-5 sm:p-8"
      >
        {step === 0 && (
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mb-2">
              {tText(UI_COPY.diagnose.steps.plant.title, lang)}
            </h1>
            <p className="text-sm text-ink-muted mb-6">
              {tText(UI_COPY.diagnose.steps.plant.subtitle, lang)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {plants.map((plant) => {
                const selected = plantId === plant.id;
                return (
                  <button
                    key={plant.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setPlantId(plant.id);
                      setError("");
                    }}
                    className={`text-left rounded-md border p-4 transition-colors min-h-[68px] flex items-start justify-between gap-3 cursor-pointer ${
                      selected
                        ? "border-forest bg-forest-tint/70 text-ink"
                        : "border-border bg-cream/60 hover:border-border-strong hover:bg-cream"
                    }`}
                  >
                    <div>
                      <span className="block font-medium text-base text-ink">
                        {tText(plant.name, lang)}
                      </span>
                      <span className="block text-xs italic text-ink-muted mt-0.5">
                        {plant.scientificName}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                        selected
                          ? "border-forest bg-forest text-paper"
                          : "border-border-strong bg-paper"
                      }`}
                    >
                      {selected && (
                        <Check className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mb-2">
              {tText(UI_COPY.diagnose.steps.parts.title, lang)}
            </h1>
            <p className="text-sm text-ink-muted mb-1">
              {tText(UI_COPY.diagnose.steps.parts.subtitle, lang)}
            </p>
            <p className="text-xs font-medium text-forest mb-5">
              {tText(UI_COPY.diagnose.selectMultiple, lang)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PART_OPTIONS.map(({ id, icon: Icon }) => {
                const selected = parts.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setParts((prev) => toggleItem(prev, id))}
                    className={`rounded-md border p-4 min-h-[58px] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-forest bg-forest-tint/70 text-ink"
                        : "border-border bg-cream/60 hover:border-border-strong hover:bg-cream"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-5 w-5 shrink-0 ${
                          selected ? "text-forest" : "text-ink-muted"
                        }`}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-sm sm:text-base">
                        {tText(UI_COPY.options.parts[id], lang)}
                      </span>
                    </span>
                    {selected && (
                      <Check
                        className="h-4 w-4 text-forest shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mb-2">
              {tText(UI_COPY.diagnose.steps.appearances.title, lang)}
            </h1>
            <p className="text-sm text-ink-muted mb-1">
              {tText(UI_COPY.diagnose.steps.appearances.subtitle, lang)}
            </p>
            <p className="text-xs font-medium text-forest mb-5">
              {tText(UI_COPY.diagnose.selectMultiple, lang)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {APPEARANCE_OPTIONS.map(({ id, icon: Icon }) => {
                const selected = appearances.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setAppearances((prev) => toggleItem(prev, id))}
                    className={`rounded-md border p-4 min-h-[58px] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-forest bg-forest-tint/70 text-ink"
                        : "border-border bg-cream/60 hover:border-border-strong hover:bg-cream"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-5 w-5 shrink-0 ${
                          selected ? "text-forest" : "text-ink-muted"
                        }`}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-sm sm:text-base">
                        {tText(UI_COPY.options.appearances[id], lang)}
                      </span>
                    </span>
                    {selected && (
                      <Check
                        className="h-4 w-4 text-forest shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mb-2">
                {tText(UI_COPY.diagnose.steps.details.title, lang)}
              </h1>
              <p className="text-sm text-ink-muted">
                {tText(UI_COPY.diagnose.steps.details.subtitle, lang)}
              </p>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-ink mb-2.5">
                {tText(UI_COPY.diagnose.steps.details.colorsLabel, lang)}
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {COLOR_OPTIONS.map(({ id, swatchClass }) => {
                  const selected = colors.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setColors((prev) => toggleItem(prev, id))}
                      className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2.5 min-h-[44px] text-sm font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-forest bg-forest-tint/75 text-ink"
                          : "border-border bg-cream/60 hover:border-border-strong"
                      }`}
                    >
                      <span
                        className={`h-3 w-3 rounded-full shrink-0 ${swatchClass}`}
                        aria-hidden="true"
                      />
                      <span>{tText(UI_COPY.options.colors[id], lang)}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold text-ink mb-2.5">
                {tText(UI_COPY.diagnose.steps.details.speedLabel, lang)}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SPEED_OPTIONS.map((id) => {
                  const selected = spreadSpeed === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setSpreadSpeed((prev) => (prev === id ? undefined : id))
                      }
                      className={`rounded-md border px-3.5 py-3 min-h-[48px] text-sm font-medium text-left transition-colors cursor-pointer ${
                        selected
                          ? "border-forest bg-forest-tint/75 text-ink"
                          : "border-border bg-cream/60 hover:border-border-strong"
                      }`}
                    >
                      {tText(UI_COPY.options.spreadSpeed[id], lang)}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold text-ink mb-2.5">
                {tText(UI_COPY.diagnose.steps.details.weatherLabel, lang)}
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {CONDITION_OPTIONS.map((id) => {
                  const selected = conditions.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setConditions((prev) => toggleItem(prev, id))}
                      className={`rounded-md border px-3.5 py-2.5 min-h-[44px] text-sm font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-forest bg-forest-tint/75 text-ink"
                          : "border-border bg-cream/60 hover:border-border-strong"
                      }`}
                    >
                      {tText(UI_COPY.options.conditions[id], lang)}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted mb-2">
              {tText(UI_COPY.diagnose.optional, lang)}
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-ink mb-2">
              {tText(UI_COPY.diagnose.steps.notes.title, lang)}
            </h1>
            <p className="text-sm text-ink-muted mb-5">
              {tText(UI_COPY.diagnose.steps.notes.subtitle, lang)}
            </p>

            <label
              htmlFor="symptom-notes"
              className="block text-sm font-medium text-ink mb-2"
            >
              {tText(UI_COPY.diagnose.steps.notes.title, lang)}
            </label>
            <textarea
              id="symptom-notes"
              rows={4}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setError("");
              }}
              placeholder={tText(UI_COPY.diagnose.steps.notes.placeholder, lang)}
              className="w-full rounded-md border border-border-strong bg-cream/60 p-3.5 text-sm sm:text-base text-ink placeholder:text-ink-muted/70 focus:border-forest focus:bg-paper"
            />
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-md border border-clay/40 bg-clay-tint/60 px-3.5 py-2.5 text-sm text-ink"
          >
            {error}
          </p>
        )}

        <div className="mt-8 pt-5 border-t border-border flex items-center justify-between gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-cream hover:bg-paper-muted px-4 py-3 min-h-[48px] text-sm font-medium text-ink transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{tText(UI_COPY.diagnose.back, lang)}</span>
            </button>
          ) : (
            <span />
          )}

          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-md bg-forest hover:bg-forest-dark text-paper px-5 py-3 min-h-[48px] text-sm font-medium transition-colors cursor-pointer"
            >
              <span>{tText(UI_COPY.diagnose.next, lang)}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-forest hover:bg-forest-dark text-paper px-6 py-3 min-h-[48px] text-sm font-medium transition-colors cursor-pointer"
            >
              <span>{tText(UI_COPY.diagnose.submit, lang)}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
