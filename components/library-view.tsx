"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, FlaskConical, Leaf, Search } from "lucide-react";
import { chip, textLink } from "@/components/ui";
import { plantFiles, plants } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import {
  APPEARANCE_OPTIONS,
  COLOUR_OPTIONS,
  LOCATION_OPTIONS,
  labelsOf,
} from "@/lib/options";
import type { Disease, Plant } from "@/lib/types";

function diseaseHaystack(disease: Disease, plant: Plant): string {
  const symptomLabels = [
    ...labelsOf(LOCATION_OPTIONS, disease.symptoms.locations, "en"),
    ...labelsOf(LOCATION_OPTIONS, disease.symptoms.locations, "hi"),
    ...labelsOf(APPEARANCE_OPTIONS, disease.symptoms.appearance, "en"),
    ...labelsOf(APPEARANCE_OPTIONS, disease.symptoms.appearance, "hi"),
    ...labelsOf(COLOUR_OPTIONS, disease.symptoms.colours, "en"),
    ...labelsOf(COLOUR_OPTIONS, disease.symptoms.colours, "hi"),
  ].join(" ");

  return [
    plant.name.en,
    plant.name.hi,
    plant.scientificName,
    disease.name.en,
    disease.name.hi,
    disease.pathogen.en,
    disease.pathogen.hi,
    disease.summary.en,
    disease.summary.hi,
    disease.type,
    symptomLabels,
  ]
    .join(" ")
    .toLowerCase();
}

export function LibraryView() {
  const { t, lang, L } = useI18n();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return plantFiles
      .map((file) => {
        const plantText = [
          file.plant.name.en,
          file.plant.name.hi,
          file.plant.scientificName,
          file.plant.intro.en,
          file.plant.intro.hi,
        ]
          .join(" ")
          .toLowerCase();

        const plantMatches = needle.length > 0 && plantText.includes(needle);
        const diseases = plantMatches
          ? file.diseases
          : file.diseases.filter((disease) =>
              needle.length === 0 ? true : diseaseHaystack(disease, file.plant).includes(needle),
            );

        return { file, diseases };
      })
      .filter((group) => group.diseases.length > 0);
  }, [query]);

  const count = results.reduce((total, group) => total + group.diseases.length, 0);

  return (
    <div className="wrap max-w-4xl">
      <header className="pb-8 pt-10 sm:pt-14">
        <p className="eyebrow">{t("library.eyebrow")}</p>
        <h1 className="mt-4 text-[32px] leading-tight sm:text-[42px]">{t("library.title")}</h1>
        <p className="mt-3 max-w-xl text-[15px] leading-7 text-ink/70">{t("library.lede")}</p>

        <div className="mt-8 max-w-md">
          <label htmlFor="library-search" className="field-label">
            {t("library.search")}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
              strokeWidth={1.5}
            />
            <input
              id="library-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("library.searchPlaceholder")}
              className="min-h-[48px] w-full rounded border border-rule bg-card py-2.5 pl-9 pr-3 text-[15px] text-ink placeholder:text-ink/40 focus:border-forest focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-forest/40"
            />
          </div>
          <p aria-live="polite" className="mt-2 text-[12px] text-ink/55">
            {t("library.count", { count })}
          </p>
        </div>
      </header>

      {count === 0 ? (
        <div className="border-t border-rule py-14">
          <h2 className="text-xl">{t("library.emptyTitle")}</h2>
          <p className="mt-2 text-[14px] leading-6 text-ink/65">{t("library.emptyText")}</p>
        </div>
      ) : (
        <div className="space-y-14 border-t border-rule pt-10">
          {results.map(({ file, diseases }) => (
            <section key={file.plant.id} id={file.plant.id} aria-labelledby={`${file.plant.id}-name`}>
              <div className="flex flex-col justify-between gap-3 border-b border-rule pb-4 sm:flex-row sm:items-end">
                <div>
                  <h2 id={`${file.plant.id}-name`} className="text-[26px] leading-tight">
                    {L(file.plant.name)}
                  </h2>
                  <p className="mt-1 text-[12px] italic text-ink/55">
                    {file.plant.scientificName} · {L(file.plant.family)}
                  </p>
                </div>
                <Link
                  href={`/diagnose?plant=${file.plant.id}`}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium text-forest ${textLink}`}
                >
                  {t("library.diagnose")}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>

              <p className="mt-3 max-w-2xl text-[13.5px] leading-6 text-ink/65">
                {L(file.plant.intro)}
              </p>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {diseases.map((disease) => (
                  <article key={disease.id} className="rounded border border-rule bg-card p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={chip}>{t(`type.${disease.type}`)}</span>
                      <span className={`${chip} border-clay/30 bg-clay-soft/50 text-clay-deep`}>
                        {t(`severity.${disease.severity}`)}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[19px] leading-6">{L(disease.name)}</h3>
                    <p className="mt-1 text-[12px] italic leading-5 text-ink/55">
                      {L(disease.pathogen)}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-6 text-ink/75">{L(disease.summary)}</p>

                    <div className="mt-4">
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-moss">
                        {t("library.symptoms")}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[
                          ...labelsOf(LOCATION_OPTIONS, disease.symptoms.locations, lang),
                          ...labelsOf(APPEARANCE_OPTIONS, disease.symptoms.appearance, lang),
                          ...labelsOf(COLOUR_OPTIONS, disease.symptoms.colours, lang),
                        ].map((label) => (
                          <span key={label} className={chip}>
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>

                    <details className="group mt-4 border-t border-rule pt-3">
                      <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-3 text-[12.5px] font-medium text-forest [&::-webkit-details-marker]:hidden">
                        {t("library.treatment")}
                        <ChevronDown
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform group-open:rotate-180"
                          strokeWidth={1.5}
                        />
                      </summary>

                      <div className="space-y-4 pb-1 pt-2">
                        <div>
                          <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-forest">
                            <Leaf aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {t("library.organic")}
                          </p>
                          <ul className="mt-1.5 space-y-1.5">
                            {disease.treatment.organic.map((step) => (
                              <li key={step.en} className="text-[12.5px] leading-5 text-ink/75">
                                {L(step)}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-clay-deep">
                            <FlaskConical aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {t("library.chemical")}
                          </p>
                          <ul className="mt-1.5 space-y-1.5">
                            {disease.treatment.chemical.map((step) => (
                              <li key={step.en} className="text-[12.5px] leading-5 text-ink/75">
                                {L(step)}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-moss">
                            {t("library.prevention")}
                          </p>
                          <ul className="mt-1.5 space-y-1.5">
                            {disease.prevention.map((tip) => (
                              <li key={tip.en} className="text-[12.5px] leading-5 text-ink/75">
                                {L(tip)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </details>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <p className="mt-12 text-[12px] leading-6 text-ink/50">
        {plants.length} crops · {t("footer.disclaimer")}
      </p>
    </div>
  );
}
