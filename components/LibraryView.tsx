"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, Search } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { DiseaseCareGuide } from "./DiseaseCareGuide";
import { UI_COPY, tText } from "@/lib/i18n";
import type { DiseaseWithPlant, PlantDiseaseCatalog } from "@/lib/types";

interface LibraryViewProps {
  catalog: PlantDiseaseCatalog[];
  initialPlantId?: string;
}

export function LibraryView({ catalog, initialPlantId }: LibraryViewProps) {
  const { lang } = useLanguage();

  const validInitial = catalog.some((c) => c.plant.id === initialPlantId)
    ? initialPlantId!
    : "all";

  const [selectedPlant, setSelectedPlant] = useState<string>(validInitial);
  const [query, setQuery] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allDiseases: DiseaseWithPlant[] = useMemo(
    () =>
      catalog.flatMap((entry) =>
        entry.diseases.map((disease) => ({
          ...disease,
          plant: entry.plant,
        })),
      ),
    [catalog],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return allDiseases.filter((item) => {
      if (selectedPlant !== "all" && item.plant.id !== selectedPlant) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        item.name.en,
        item.name.hi,
        item.scientificName,
        item.plant.name.en,
        item.plant.name.hi,
        item.overview.en,
        item.overview.hi,
        ...item.symptoms.keywords.en,
        ...item.symptoms.keywords.hi,
        ...item.symptoms.appearances.map((a) => UI_COPY.options.appearances[a].en),
        ...item.symptoms.appearances.map((a) => UI_COPY.options.appearances[a].hi),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allDiseases, query, selectedPlant]);

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-ink mb-2">
          {tText(UI_COPY.library.title, lang)}
        </h1>
        <p className="text-sm sm:text-base text-ink-muted">
          {tText(UI_COPY.library.subtitle, lang)}
        </p>
      </header>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="library-search" className="sr-only">
            {tText(UI_COPY.library.searchPlaceholder, lang)}
          </label>
          <Search
            className="h-4 w-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            id="library-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tText(UI_COPY.library.searchPlaceholder, lang)}
            className="w-full rounded-md border border-border-strong bg-paper pl-10 pr-4 py-3 min-h-[48px] text-sm sm:text-base text-ink placeholder:text-ink-muted/70 focus:border-forest"
          />
        </div>

        <div
          role="tablist"
          aria-label={tText(UI_COPY.library.allPlants, lang)}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedPlant === "all"}
            onClick={() => setSelectedPlant("all")}
            className={`rounded-md border px-3.5 py-2 min-h-[42px] text-sm font-medium transition-colors cursor-pointer ${
              selectedPlant === "all"
                ? "border-forest bg-forest text-paper"
                : "border-border-strong bg-paper text-ink hover:bg-paper-muted"
            }`}
          >
            {tText(UI_COPY.library.allPlants, lang)}
          </button>
          {catalog.map(({ plant }) => {
            const active = selectedPlant === plant.id;
            return (
              <button
                key={plant.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPlant(plant.id)}
                className={`rounded-md border px-3.5 py-2 min-h-[42px] text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-forest bg-forest text-paper"
                    : "border-border-strong bg-paper text-ink hover:bg-paper-muted"
                }`}
              >
                {tText(plant.name, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-paper p-6 text-center">
          <p className="text-sm sm:text-base text-ink-muted mb-4">
            {tText(UI_COPY.library.noResults, lang)}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedPlant("all");
            }}
            className="rounded-md border border-border-strong bg-cream hover:bg-paper-muted px-4 py-2.5 text-sm font-medium text-ink cursor-pointer"
          >
            {tText(UI_COPY.library.allPlants, lang)}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-lg border border-border bg-paper p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-forest mb-1.5">
                      <span>{tText(item.plant.name, lang)}</span>
                      <span className="text-border-strong">·</span>
                      <span className="text-ink-muted">
                        {tText(UI_COPY.result.category[item.category], lang)}
                      </span>
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-medium text-ink">
                      {tText(item.name, lang)}
                    </h2>
                    <p className="text-xs italic text-ink-muted mt-0.5">
                      {item.scientificName}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      href={`/diagnose?plant=${item.plant.id}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-cream hover:bg-paper-muted px-3 py-2 min-h-[40px] text-xs font-medium text-ink transition-colors"
                    >
                      <span>{tText(UI_COPY.library.diagnoseThisCrop, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-forest hover:bg-forest-dark text-paper px-3.5 py-2 min-h-[40px] text-xs font-medium transition-colors cursor-pointer"
                    >
                      <span>
                        {isOpen
                          ? tText(UI_COPY.library.hideGuide, lang)
                          : tText(UI_COPY.library.readMore, lang)}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {!isOpen && (
                  <p className="mt-3 text-sm text-ink-muted leading-relaxed line-clamp-2">
                    {tText(item.overview, lang)}
                  </p>
                )}

                <div className="mt-3.5 flex flex-wrap gap-1.5 text-xs text-ink-muted">
                  <span className="font-medium text-ink mr-1">
                    {tText(UI_COPY.library.keySigns, lang)}:
                  </span>
                  {item.symptoms.appearances.map((app) => (
                    <span
                      key={app}
                      className="rounded bg-paper-muted px-2 py-0.5 text-ink"
                    >
                      {tText(UI_COPY.options.appearances[app], lang)}
                    </span>
                  ))}
                  {item.symptoms.parts.map((part) => (
                    <span
                      key={part}
                      className="rounded border border-border px-2 py-0.5 text-ink-muted"
                    >
                      {tText(UI_COPY.options.parts[part], lang)}
                    </span>
                  ))}
                </div>

                {isOpen && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <DiseaseCareGuide disease={item} lang={lang} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
