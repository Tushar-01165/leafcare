"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Info,
  Sprout,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { DiseaseCareGuide } from "./DiseaseCareGuide";
import { UI_COPY, tText } from "@/lib/i18n";
import type {
  ConfidenceLevel,
  DiagnosisMatch,
  DiagnosisResult,
  Language,
  SymptomInput,
} from "@/lib/types";

interface ResultViewProps {
  result: DiagnosisResult;
  input: SymptomInput;
}

function buildEditUrl(input: SymptomInput): string {
  const params = new URLSearchParams();
  if (input.plantId) params.set("plant", input.plantId);
  if (input.parts.length > 0) params.set("parts", input.parts.join(","));
  if (input.appearances.length > 0)
    params.set("appearances", input.appearances.join(","));
  if (input.colors.length > 0) params.set("colors", input.colors.join(","));
  if (input.spreadSpeed) params.set("speed", input.spreadSpeed);
  if (input.conditions.length > 0)
    params.set("conditions", input.conditions.join(","));
  if (input.notes?.trim()) params.set("notes", input.notes.trim());
  const qs = params.toString();
  return qs ? `/diagnose?${qs}` : "/diagnose";
}

function confidenceStyle(confidence: ConfidenceLevel): string {
  if (confidence === "high") {
    return "bg-forest-tint text-forest border-forest/30";
  }
  if (confidence === "moderate") {
    return "bg-clay-tint text-clay border-clay/30";
  }
  return "bg-paper-muted text-ink-muted border-border-strong";
}

function formatMatchedTokens(match: DiagnosisMatch, lang: Language): string[] {
  const tokens: string[] = [];
  for (const part of match.matched.parts) {
    tokens.push(tText(UI_COPY.options.parts[part], lang));
  }
  for (const app of match.matched.appearances) {
    tokens.push(tText(UI_COPY.options.appearances[app], lang));
  }
  for (const color of match.matched.colors) {
    tokens.push(tText(UI_COPY.options.colors[color], lang));
  }
  for (const cond of match.matched.conditions) {
    tokens.push(tText(UI_COPY.options.conditions[cond], lang));
  }
  for (const kw of match.matched.keywords.slice(0, 2)) {
    tokens.push(`“${kw}”`);
  }
  return tokens;
}

export function ResultView({ result, input }: ResultViewProps) {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(
    result.matches[0]?.disease.id ?? "",
  );

  const editUrl = buildEditUrl(input);

  if (result.status === "empty") {
    return (
      <div className="max-w-xl mx-auto rounded-lg border border-border bg-paper p-6 sm:p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-cream text-forest mb-4">
          <Sprout className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h1 className="font-editorial text-2xl font-medium text-ink mb-2">
          {tText(UI_COPY.result.emptyTitle, lang)}
        </h1>
        <p className="text-sm sm:text-base text-ink-muted mb-6">
          {tText(UI_COPY.result.emptyBody, lang)}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/diagnose"
            className="inline-flex items-center justify-center rounded-md bg-forest hover:bg-forest-dark text-paper font-medium px-5 py-3 min-h-[48px] text-sm transition-colors"
          >
            {tText(UI_COPY.home.startCta, lang)}
          </Link>
          <Link
            href="/library"
            className="inline-flex items-center justify-center rounded-md border border-border-strong bg-cream hover:bg-paper-muted text-ink font-medium px-5 py-3 min-h-[48px] text-sm transition-colors"
          >
            {tText(UI_COPY.home.browseCta, lang)}
          </Link>
        </div>
      </div>
    );
  }

  const activeMatch =
    result.matches.find((m) => m.disease.id === selectedId) ?? result.matches[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {result.plant && (
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest mb-1">
              {tText(result.plant.name, lang)} — {result.plant.scientificName}
            </p>
          )}
          <h1 className="font-editorial text-2xl sm:text-4xl font-medium text-ink">
            {tText(UI_COPY.result.heading, lang)}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={editUrl}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-paper hover:bg-paper-muted px-3.5 py-2.5 min-h-[44px] text-sm font-medium text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{tText(UI_COPY.result.adjust, lang)}</span>
          </Link>
          <Link
            href="/diagnose"
            className="inline-flex items-center rounded-md border border-border-strong bg-cream hover:bg-paper-muted px-3.5 py-2.5 min-h-[44px] text-sm font-medium text-ink transition-colors"
          >
            {tText(UI_COPY.result.retake, lang)}
          </Link>
        </div>
      </div>

      {result.status === "no_confident_match" && (
        <div className="rounded-lg border border-clay/40 bg-clay-tint/40 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="h-5 w-5 text-clay shrink-0 mt-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h2 className="font-editorial text-xl font-medium text-ink mb-1.5">
                {tText(UI_COPY.result.noMatchTitle, lang)}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed mb-4">
                {tText(UI_COPY.result.noMatchBody, lang)}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={editUrl}
                  className="inline-flex items-center rounded-md bg-forest hover:bg-forest-dark text-paper px-4 py-2.5 text-sm font-medium transition-colors"
                >
                  {tText(UI_COPY.result.adjust, lang)}
                </Link>
                {result.plant && (
                  <Link
                    href={`/library?plant=${result.plant.id}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-paper hover:bg-paper-muted text-ink px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    <BookOpen className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      {tText(UI_COPY.result.browsePlant, lang)}{" "}
                      {tText(result.plant.name, lang)}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {result.matches.length > 0 && (
        <section aria-label={tText(UI_COPY.result.topMatches, lang)}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-3">
            {result.status === "no_confident_match"
              ? tText(UI_COPY.result.weakCandidatesNote, lang)
              : tText(UI_COPY.result.topMatches, lang)}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {result.matches.map((match, idx) => {
              const isSelected = activeMatch?.disease.id === match.disease.id;
              const matchedTokens = formatMatchedTokens(match, lang);

              return (
                <button
                  key={match.disease.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(match.disease.id)}
                  className={`text-left rounded-lg border p-4 transition-colors flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "border-forest bg-paper ring-1 ring-forest"
                      : "border-border bg-paper/70 hover:border-border-strong hover:bg-paper"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-semibold text-ink-muted">
                        #{idx + 1}
                        {idx === 0 && result.status === "matched"
                          ? ` · ${tText(UI_COPY.result.bestMatch, lang)}`
                          : ""}
                      </span>
                      <span
                        className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-semibold ${confidenceStyle(
                          match.confidence,
                        )}`}
                      >
                        {tText(UI_COPY.result.confidence[match.confidence], lang)} ·{" "}
                        {match.score}%
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-medium text-ink leading-snug">
                      {tText(match.disease.name, lang)}
                    </h3>
                    <p className="text-xs italic text-ink-muted mt-0.5 mb-3">
                      {match.disease.scientificName} ·{" "}
                      {tText(UI_COPY.result.category[match.disease.category], lang)}
                    </p>
                  </div>

                  {matchedTokens.length > 0 && (
                    <div className="pt-2.5 border-t border-border/80">
                      <p className="text-[11px] font-medium text-ink-muted mb-1.5">
                        {tText(UI_COPY.result.matchedOn, lang)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {matchedTokens.slice(0, 4).map((token, i) => (
                          <span
                            key={i}
                            className="inline-block rounded bg-paper-muted px-2 py-0.5 text-[11px] text-ink"
                          >
                            {token}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {activeMatch && (
        <section
          aria-label={tText(activeMatch.disease.name, lang)}
          className="rounded-lg border border-border bg-paper p-5 sm:p-8"
        >
          <div className="border-b border-border pb-4 mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-forest mb-1">
                {tText(UI_COPY.result.viewingDetails, lang)}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-ink">
                {tText(activeMatch.disease.name, lang)}
              </h2>
              <p className="text-sm italic text-ink-muted mt-0.5">
                {activeMatch.disease.scientificName}
              </p>
            </div>
            <span
              className={`inline-flex items-center rounded border px-2.5 py-1 text-xs font-semibold ${confidenceStyle(
                activeMatch.confidence,
              )}`}
            >
              {tText(UI_COPY.result.confidence[activeMatch.confidence], lang)}{" "}
              {tText(UI_COPY.result.confidenceLabel, lang)} ({activeMatch.score}%)
            </span>
          </div>

          <DiseaseCareGuide disease={activeMatch.disease} lang={lang} />
        </section>
      )}

      <aside
        aria-label="Guidance disclaimer"
        className="rounded-lg border border-border bg-paper-muted/70 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted leading-relaxed"
      >
        <Info className="h-4 w-4 text-ink-muted shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
        <p>{tText(UI_COPY.result.disclaimer, lang)}</p>
      </aside>
    </div>
  );
}
