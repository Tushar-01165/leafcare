"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CircleHelp,
  FlaskConical,
  Info,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { primaryButton, secondaryButton, chip } from "@/components/ui";
import { getPlant } from "@/lib/data";
import { diagnose } from "@/lib/diagnose";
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
  DiagnosisInput,
  MatchConfidence,
  SpreadSpeed,
  SymptomAppearance,
  SymptomColour,
  SymptomLocation,
  WateringPractice,
  WeatherCondition,
} from "@/lib/types";

function parseList<T extends string>(value: string | null, allowed: readonly T[]): T[] {
  if (!value) return [];
  return value
    .split(",")
    .filter((item): item is T => (allowed as readonly string[]).includes(item));
}

function parseOne<T extends string>(value: string | null, allowed: readonly T[]): T | null {
  if (!value) return null;
  return (allowed as readonly string[]).includes(value) ? (value as T) : null;
}

const confidenceTone: Record<MatchConfidence, { bar: string; text: string }> = {
  high: { bar: "bg-forest", text: "text-forest" },
  moderate: { bar: "bg-moss", text: "text-forest" },
  low: { bar: "bg-clay", text: "text-clay-deep" },
  weak: { bar: "bg-rule", text: "text-ink/55" },
};

export function ResultView() {
  const params = useSearchParams();
  const { t, lang, L } = useI18n();

  const plant = getPlant(params.get("plant") ?? "");

  if (!plant) {
    return (
      <div className="wrap max-w-2xl py-16 sm:py-24">
        <p className="eyebrow">{t("result.eyebrow")}</p>
        <h1 className="mt-4 text-[30px] leading-tight sm:text-[38px]">
          {t("result.emptyTitle")}
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-ink/70">{t("result.emptyText")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/diagnose" className={primaryButton}>
            {t("result.emptyCta")}
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link href="/library" className={secondaryButton}>
            {t("result.library")}
          </Link>
        </div>
      </div>
    );
  }

  const input: DiagnosisInput = {
    plantId: plant.id,
    locations: parseList<SymptomLocation>(
      params.get("where"),
      LOCATION_OPTIONS.map((option) => option.value),
    ),
    appearance: parseList<SymptomAppearance>(
      params.get("look"),
      APPEARANCE_OPTIONS.map((option) => option.value),
    ),
    colours: parseList<SymptomColour>(
      params.get("colour"),
      COLOUR_OPTIONS.map((option) => option.value),
    ),
    spread: parseOne<SpreadSpeed>(
      params.get("spread"),
      SPREAD_OPTIONS.map((option) => option.value),
    ),
    weather: parseList<WeatherCondition>(
      params.get("weather"),
      WEATHER_OPTIONS.map((option) => option.value),
    ),
    watering: parseList<WateringPractice>(
      params.get("water"),
      WATERING_OPTIONS.map((option) => option.value),
    ),
    notes: (params.get("notes") ?? "").slice(0, 600),
  };

  const result = diagnose(input);
  const best = result.matches[0];
  const hasHoles = input.appearance.includes("holes");

  if (!best) {
    return (
      <div className="wrap max-w-2xl py-16">
        <h1 className="text-[30px]">{t("result.titleNoMatch")}</h1>
        <p className="mt-4 text-[15px] leading-7 text-ink/70">{t("result.ledeNoMatch")}</p>
        <Link href="/diagnose" className={`${primaryButton} mt-8`}>
          {t("result.emptyCta")}
        </Link>
      </div>
    );
  }

  const changeHref = `/diagnose?plant=${plant.id}`;

  const answerGroups = [
    { label: t("wizard.stepWhere"), values: labelsOf(LOCATION_OPTIONS, input.locations, lang) },
    { label: t("wizard.stepLook"), values: labelsOf(APPEARANCE_OPTIONS, input.appearance, lang) },
    { label: t("wizard.stepColour"), values: labelsOf(COLOUR_OPTIONS, input.colours, lang) },
    {
      label: t("wizard.stepSpread"),
      values: input.spread ? labelsOf(SPREAD_OPTIONS, [input.spread], lang) : [],
    },
    { label: t("wizard.stepWeather"), values: labelsOf(WEATHER_OPTIONS, input.weather, lang) },
    {
      label: t("wizard.stepWater"),
      values: labelsOf(WATERING_OPTIONS, input.watering, lang),
    },
  ].filter((group) => group.values.length > 0);

  return (
    <div className="wrap max-w-4xl">
      <header className="border-b border-rule pb-9 pt-10 sm:pt-14">
        <p className="eyebrow">
          {t("result.eyebrow")} · {t("result.forPlant", { plant: L(plant.name) })}
        </p>
        <h1 className="mt-4 max-w-2xl text-[32px] leading-[1.14] sm:text-[43px]">
          {result.confident
            ? t("result.titleKnown", { disease: L(best.disease.name) })
            : t("result.titleNoMatch")}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink/75">
          {result.confident ? t("result.ledeKnown") : t("result.ledeNoMatch")}
        </p>

        {!result.confident ? (
          <div className="mt-6 max-w-2xl border-l-2 border-clay pl-4 text-[13.5px] leading-6 text-ink/75">
            {t("result.noMatchAdvice")}
          </div>
        ) : null}

        {hasHoles ? (
          <div className="mt-6 flex max-w-2xl gap-2.5 text-[13px] leading-6 text-ink/65">
            <Info aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-clay-deep" strokeWidth={1.5} />
            <p>{t("result.holesNote")}</p>
          </div>
        ) : null}
      </header>

      <section aria-labelledby="ranked-title" className="pt-9">
        <h2 id="ranked-title" className="text-xl">
          {result.confident ? t("result.ranked") : t("result.closest")}
        </h2>
        <ol className="mt-4 border-t border-rule">
          {result.matches.map((match, index) => {
            const tone = confidenceTone[match.confidence];
            return (
              <li
                key={match.disease.id}
                className={`grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-rule py-4 ${
                  index === 0 ? "bg-card/70" : ""
                }`}
              >
                <span className="pt-1 font-serif text-[12px] text-clay-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] leading-6">
                    {L(match.disease.name)}
                    {index === 0 && result.confident ? (
                      <span className="ml-2 align-middle text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-moss">
                        {t("result.closest")}
                      </span>
                    ) : null}
                  </h3>
                  <p className="mt-0.5 text-[12px] italic leading-5 text-ink/55">
                    {L(match.disease.pathogen)}
                  </p>
                </div>
                <div className="w-[86px] text-right sm:w-[130px]">
                  <p className={`text-[11px] font-medium uppercase tracking-[0.08em] ${tone.text}`}>
                    {t(`result.confidence.${match.confidence}`)}
                  </p>
                  <div className="mt-1.5 h-1 w-full bg-rule/60" aria-hidden="true">
                    <div
                      className={`h-full ${tone.bar}`}
                      style={{ width: `${Math.max(8, Math.round(match.score * 100))}%` }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-10">
        <article>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-moss">
            {t("result.pathogen")}
          </p>
          <p className="mt-1 font-serif text-[17px] italic text-forest-deep">
            {L(best.disease.pathogen)}
          </p>

          <section className="mt-8">
            <h2 className="text-xl">{t("result.what")}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink/80">{L(best.disease.summary)}</p>
          </section>

          <section className="mt-7">
            <h2 className="text-xl">{t("result.why")}</h2>
            <p className="mt-3 text-[15px] leading-7 text-ink/80">{L(best.disease.causes)}</p>
          </section>

          <section className="mt-10 border-t border-rule pt-7">
            <h2 className="text-xl">{t("result.treatment")}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded border border-rule bg-card p-4 sm:p-5">
                <div className="flex items-center gap-2 text-forest">
                  <Leaf aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                  <h3 className="text-[15px]">{t("result.organic")}</h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {best.disease.treatment.organic.map((step) => (
                    <li key={step.en} className="flex gap-2.5 text-[13.5px] leading-6 text-ink/80">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-moss" />
                      <span>{L(step)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-clay/35 bg-clay-soft/40 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-clay-deep">
                  <FlaskConical aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                  <h3 className="text-[15px]">{t("result.chemical")}</h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {best.disease.treatment.chemical.map((step) => (
                    <li key={step.en} className="flex gap-2.5 text-[13.5px] leading-6 text-ink/80">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-clay" />
                      <span>{L(step)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-5 text-ink/55">{t("result.chemicalNote")}</p>
          </section>

          <section className="mt-9">
            <div className="flex items-center gap-2 text-forest">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              <h2 className="text-xl">{t("result.prevention")}</h2>
            </div>
            <ol className="mt-4 space-y-3">
              {best.disease.prevention.map((tip, index) => (
                <li key={tip.en} className="flex gap-4 text-[14px] leading-6 text-ink/80">
                  <span className="font-serif text-[12px] leading-6 text-clay-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{L(tip)}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-9 border-l-2 border-clay bg-card/60 px-5 py-4">
            <div className="flex items-center gap-2 text-clay-deep">
              <CircleHelp aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              <h2 className="text-[17px]">{t("result.expert")}</h2>
            </div>
            <p className="mt-2 text-[14px] leading-6 text-ink/80">{L(best.disease.expertHelp)}</p>
          </section>
        </article>

        <aside className="space-y-7">
          <div className="rounded border border-rule bg-card p-5">
            <h2 className="text-[13px] font-medium uppercase tracking-[0.12em] text-moss">
              {t("result.answers")}
            </h2>
            <dl className="mt-4 space-y-3">
              {answerGroups.map((group) => (
                <div key={group.label}>
                  <dt className="text-[11px] uppercase tracking-[0.08em] text-ink/45">
                    {group.label}
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {group.values.map((value) => (
                      <span key={value} className={chip}>
                        {value}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            {input.notes ? (
              <div className="mt-4 border-t border-rule pt-3">
                <p className="text-[11px] uppercase tracking-[0.08em] text-ink/45">
                  {t("result.notes")}
                </p>
                <p className="mt-1 text-[13px] leading-6 text-ink/75">{input.notes}</p>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-2.5">
            <Link href={changeHref} className={secondaryButton}>
              {t("common.changeAnswers")}
            </Link>
            <Link href="/diagnose" className={primaryButton}>
              {t("common.startOver")}
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-14 border-y border-rule py-6">
        <div className="flex gap-3">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-forest" strokeWidth={1.5} />
          <div>
            <h2 className="text-[15px]">{t("result.disclaimerTitle")}</h2>
            <p className="mt-1.5 max-w-3xl text-[12.5px] leading-6 text-ink/65">
              {t("result.disclaimer")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
