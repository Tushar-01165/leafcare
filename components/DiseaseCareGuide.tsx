"use client";

import { Leaf, FlaskConical, ShieldCheck, PhoneCall } from "lucide-react";
import { UI_COPY, tList, tText } from "@/lib/i18n";
import type { DiseaseRecord, Language } from "@/lib/types";

interface DiseaseCareGuideProps {
  disease: DiseaseRecord;
  lang: Language;
}

export function DiseaseCareGuide({ disease, lang }: DiseaseCareGuideProps) {
  const organicSteps = tList(disease.treatments.organic, lang);
  const chemicalSteps = tList(disease.treatments.chemical, lang);
  const preventionTips = tList(disease.prevention, lang);

  return (
    <div className="space-y-6">
      <section aria-label={tText(UI_COPY.result.overviewTitle, lang)}>
        <h3 className="font-editorial text-lg font-medium text-ink mb-2">
          {tText(UI_COPY.result.overviewTitle, lang)}
        </h3>
        <p className="text-[15px] leading-relaxed text-ink-muted">
          {tText(disease.overview, lang)}
        </p>
      </section>

      <section aria-label={tText(UI_COPY.result.treatmentTitle, lang)}>
        <h3 className="font-editorial text-lg font-medium text-ink mb-3">
          {tText(UI_COPY.result.treatmentTitle, lang)}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-forest-tint/45 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-forest font-semibold text-sm mb-3">
              <Leaf className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <h4>{tText(UI_COPY.result.organicTitle, lang)}</h4>
            </div>
            <ol className="space-y-2.5 text-sm text-ink leading-relaxed list-decimal pl-4">
              {organicSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-border bg-clay-tint/55 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-clay font-semibold text-sm mb-3">
              <FlaskConical
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h4>{tText(UI_COPY.result.chemicalTitle, lang)}</h4>
            </div>
            <ol className="space-y-2.5 text-sm text-ink leading-relaxed list-decimal pl-4">
              {chemicalSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        aria-label={tText(UI_COPY.result.preventionTitle, lang)}
        className="rounded-lg border border-border bg-paper p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 text-forest font-semibold text-sm mb-3">
          <ShieldCheck
            className="h-4 w-4 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <h3 className="font-sans">{tText(UI_COPY.result.preventionTitle, lang)}</h3>
        </div>
        <ul className="space-y-2 text-sm text-ink-muted leading-relaxed list-disc pl-4">
          {preventionTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </section>

      <section
        aria-label={tText(UI_COPY.result.expertTitle, lang)}
        className="rounded-lg border border-clay/35 bg-clay-tint/35 p-4 sm:p-5"
      >
        <div className="flex items-start gap-2.5">
          <PhoneCall
            className="h-4 w-4 text-clay shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div>
            <h3 className="text-sm font-semibold text-ink mb-1">
              {tText(UI_COPY.result.expertTitle, lang)}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {tText(disease.seekExpertHelp, lang)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
