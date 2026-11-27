"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { primaryButton, secondaryButton, chip } from "@/components/ui";
import { plants } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import {
  APPEARANCE_OPTIONS,
  COLOUR_OPTIONS,
  LOCATION_OPTIONS,
  SPREAD_OPTIONS,
  WATERING_OPTIONS,
  WEATHER_OPTIONS,
  labelsOf,
} from "@/lib/options";
import type {
  Option,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColour,
  SymptomLocation,
  WateringPractice,
  WeatherCondition,
} from "@/lib/types";

const TOTAL_STEPS = 7;

type OptionGridProps<T extends string> = {
  options: Option<T>[];
  selected: T[];
  onSelect: (value: T) => void;
  multiple?: boolean;
  name: string;
  lang: "en" | "hi";
};

function OptionGrid<T extends string>({
  options,
  selected,
  onSelect,
  multiple = false,
  name,
  lang,
}: OptionGridProps<T>) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = selected.includes(option.value);
        return (
          <label
            key={option.value}
            className={`flex min-h-[58px] cursor-pointer items-start gap-3 rounded border px-4 py-3.5 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest ${
              isSelected
                ? "border-forest bg-forest-soft/70"
                : "border-rule bg-card hover:border-forest/45"
            }`}
          >
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              checked={isSelected}
              onChange={() => onSelect(option.value)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center border ${
                multiple ? "rounded-sm" : "rounded-full"
              } ${isSelected ? "border-forest bg-forest text-paper" : "border-ink/25 bg-paper"}`}
            >
              {isSelected ? <Check className="h-3 w-3" strokeWidth={2.5} /> : null}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] leading-6 text-ink">{option.label[lang]}</span>
              {option.hint ? (
                <span className="mt-1 block text-[12.5px] leading-5 text-ink/60">
                  {option.hint[lang]}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export function DiagnosisWizard() {
  const { t, lang, L } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const requestedPlant = params.get("plant") ?? "";

  const [step, setStep] = useState(0);
  const [plantId, setPlantId] = useState(
    plants.some((plant) => plant.id === requestedPlant) ? requestedPlant : "",
  );
  const [locations, setLocations] = useState<SymptomLocation[]>([]);
  const [appearance, setAppearance] = useState<SymptomAppearance[]>([]);
  const [colours, setColours] = useState<SymptomColour[]>([]);
  const [spread, setSpread] = useState<SpreadSpeed | null>(null);
  const [weather, setWeather] = useState<WeatherCondition[]>([]);
  const [watering, setWatering] = useState<WateringPractice | null>(null);
  const [notes, setNotes] = useState("");

  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const selectedPlant = plants.find((plant) => plant.id === plantId);

  const toggle = <T extends string>(
    value: T,
    current: T[],
    setCurrent: (next: T[]) => void,
  ) => {
    setCurrent(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  };

  const valid = [
    Boolean(plantId),
    locations.length > 0,
    appearance.length > 0,
    colours.length > 0,
    Boolean(spread),
    weather.length > 0 && Boolean(watering),
    true,
  ];
  const canContinue = valid[step];

  const goNext = () => {
    if (!canContinue) return;
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goBack = () => {
    if (step === 0) return;
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    const firstInvalid = valid.findIndex((isValid) => !isValid);
    if (firstInvalid !== -1) {
      setStep(firstInvalid);
      return;
    }
    const query = new URLSearchParams();
    query.set("plant", plantId);
    query.set("where", locations.join(","));
    query.set("look", appearance.join(","));
    query.set("colour", colours.join(","));
    query.set("spread", spread ?? "");
    query.set("weather", weather.join(","));
    query.set("water", watering ?? "");
    if (notes.trim()) query.set("notes", notes.trim().slice(0, 600));
    router.push(`/result?${query.toString()}`);
  };

  const question = [
    { title: t("wizard.plant.title"), hint: t("wizard.plant.hint") },
    { title: t("wizard.where.title"), hint: t("wizard.where.hint") },
    { title: t("wizard.look.title"), hint: t("wizard.look.hint") },
    { title: t("wizard.colour.title"), hint: t("wizard.colour.hint") },
    { title: t("wizard.spread.title"), hint: t("wizard.spread.hint") },
    { title: t("wizard.conditions.title"), hint: t("wizard.conditions.hint") },
    { title: t("wizard.notes.title"), hint: t("wizard.notes.hint") },
  ][step];

  const summary = [
    { label: t("wizard.stepPlant"), values: selectedPlant ? [L(selectedPlant.name)] : [] },
    { label: t("wizard.stepWhere"), values: labelsOf(LOCATION_OPTIONS, locations, lang) },
    { label: t("wizard.stepLook"), values: labelsOf(APPEARANCE_OPTIONS, appearance, lang) },
    { label: t("wizard.stepColour"), values: labelsOf(COLOUR_OPTIONS, colours, lang) },
    {
      label: t("wizard.stepSpread"),
      values: spread ? labelsOf(SPREAD_OPTIONS, [spread], lang) : [],
    },
    { label: t("wizard.stepWeather"), values: labelsOf(WEATHER_OPTIONS, weather, lang) },
    {
      label: t("wizard.stepWater"),
      values: watering ? labelsOf(WATERING_OPTIONS, [watering], lang) : [],
    },
  ];

  return (
    <div className="wrap max-w-3xl">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 pt-10 sm:pt-12">
        <p className="eyebrow">{t("wizard.eyebrow")}</p>
        <p className="text-[12px] tracking-wide text-ink/55">
          {t("wizard.stepOf", { current: step + 1, total: TOTAL_STEPS })}
        </p>
      </div>

      <div
        className="h-[3px] w-full bg-rule"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={step + 1}
        aria-label={t("wizard.stepOf", { current: step + 1, total: TOTAL_STEPS })}
      >
        <div
          className="h-full bg-forest transition-[width] duration-300"
          style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
        />
      </div>

      <section className="pt-9 sm:pt-11">
        <h1
          id="step-heading"
          ref={headingRef}
          tabIndex={-1}
          className="max-w-xl text-[27px] leading-[1.2] outline-none sm:text-[33px]"
        >
          {question.title}
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-6 text-ink/70">{question.hint}</p>

        <div className="mt-7">
          {step === 0 ? (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {plants.map((plant) => {
                const isSelected = plantId === plant.id;
                return (
                  <label
                    key={plant.id}
                    className={`flex min-h-[76px] cursor-pointer items-start gap-3 rounded border px-4 py-3.5 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest ${
                      isSelected
                        ? "border-forest bg-forest-soft/70"
                        : "border-rule bg-card hover:border-forest/45"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plant"
                      checked={isSelected}
                      onChange={() => setPlantId(plant.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${
                        isSelected ? "border-forest bg-forest text-paper" : "border-ink/25 bg-paper"
                      }`}
                    >
                      {isSelected ? <Check className="h-3 w-3" strokeWidth={2.5} /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-[18px] leading-6 text-forest-deep">
                        {L(plant.name)}
                      </span>
                      <span className="mt-0.5 block text-[12px] italic leading-5 text-ink/55">
                        {plant.scientificName}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          ) : null}

          {step === 1 ? (
            <div role="group" aria-labelledby="step-heading">
              <OptionGrid
                options={LOCATION_OPTIONS}
                selected={locations}
                onSelect={(value) => toggle(value, locations, setLocations)}
                multiple
                name="locations"
                lang={lang}
              />
            </div>
          ) : null}

          {step === 2 ? (
            <div role="group" aria-labelledby="step-heading">
              <OptionGrid
                options={APPEARANCE_OPTIONS}
                selected={appearance}
                onSelect={(value) => toggle(value, appearance, setAppearance)}
                multiple
                name="appearance"
                lang={lang}
              />
            </div>
          ) : null}

          {step === 3 ? (
            <div role="group" aria-labelledby="step-heading">
              <OptionGrid
                options={COLOUR_OPTIONS}
                selected={colours}
                onSelect={(value) => toggle(value, colours, setColours)}
                multiple
                name="colours"
                lang={lang}
              />
            </div>
          ) : null}

          {step === 4 ? (
            <div role="group" aria-labelledby="step-heading">
              <OptionGrid
                options={SPREAD_OPTIONS}
                selected={spread ? [spread] : []}
                onSelect={(value) => setSpread(value)}
                name="spread"
                lang={lang}
              />
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-8">
              <div role="group" aria-labelledby="weather-label">
                <p id="weather-label" className="mb-3 text-[13px] font-medium uppercase tracking-[0.1em] text-moss">
                  {t("wizard.weather.title")}
                </p>
                <OptionGrid
                  options={WEATHER_OPTIONS}
                  selected={weather}
                  onSelect={(value) => toggle(value, weather, setWeather)}
                  multiple
                  name="weather"
                  lang={lang}
                />
              </div>
              <div role="group" aria-labelledby="water-label">
                <p id="water-label" className="mb-3 text-[13px] font-medium uppercase tracking-[0.1em] text-moss">
                  {t("wizard.watering.title")}
                </p>
                <p className="mb-3 text-[13px] leading-5 text-ink/60">{t("wizard.watering.hint")}</p>
                <OptionGrid
                  options={WATERING_OPTIONS}
                  selected={watering ? [watering] : []}
                  onSelect={(value) => setWatering(value)}
                  name="watering"
                  lang={lang}
                />
              </div>
            </div>
          ) : null}

          {step === 6 ? (
            <div className="space-y-8">
              <div>
                <label htmlFor="notes" className="field-label">
                  {t("wizard.notes.title")}{" "}
                  <span className="font-normal text-ink/50">({t("common.optional")})</span>
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value.slice(0, 600))}
                  rows={5}
                  placeholder={t("wizard.notes.placeholder")}
                  className="w-full rounded border border-rule bg-card px-3.5 py-3 text-[15px] leading-7 text-ink placeholder:text-ink/40 focus:border-forest focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-forest/40"
                />
              </div>

              <div className="border-t border-rule pt-6">
                <h2 className="text-lg">{t("wizard.review")}</h2>
                <p className="mt-1 text-[12.5px] text-ink/60">{t("wizard.reviewHint")}</p>
                <dl className="mt-4 space-y-3">
                  {summary.map((row, index) =>
                    row.values.length > 0 ? (
                      <div key={`${row.label}-${index}`} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <dt className="w-28 shrink-0 text-[12px] uppercase tracking-[0.08em] text-moss">
                          {row.label}
                        </dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {row.values.map((value) => (
                            <span key={value} className={chip}>
                              {value}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ) : null,
                  )}
                </dl>
              </div>
            </div>
          ) : null}
        </div>

        {!canContinue ? (
          <p role="status" className="mt-4 text-[12.5px] text-clay-deep">
            {t("wizard.required")}
          </p>
        ) : null}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-rule pt-6">
          <button
            type="button"
            onClick={goBack}
            className={`${secondaryButton} ${step === 0 ? "invisible" : ""}`}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            {t("common.back")}
          </button>

          {step < TOTAL_STEPS - 1 ? (
            <button type="button" onClick={goNext} disabled={!canContinue} className={primaryButton}>
              {t("common.continue")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </button>
          ) : (
            <button type="button" onClick={submit} className={primaryButton}>
              {t("wizard.submit")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
