"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { UI_COPY, tText } from "@/lib/i18n";

export function HomeView() {
  const { lang } = useLanguage();

  return (
    <div className="py-6 sm:py-14 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-4">
        {tText(UI_COPY.home.eyebrow, lang)}
      </p>

      <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-ink leading-[1.14] mb-6">
        {tText(UI_COPY.home.headline, lang)}
      </h1>

      <p className="text-base sm:text-lg text-ink-muted leading-relaxed mb-8">
        {tText(UI_COPY.home.howItWorks, lang)}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
        <Link
          href="/diagnose"
          className="inline-flex items-center justify-center gap-2.5 rounded-md bg-forest hover:bg-forest-dark text-paper font-medium px-6 py-3.5 text-base transition-colors min-h-[52px]"
        >
          <span>{tText(UI_COPY.home.startCta, lang)}</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>

        <Link
          href="/library"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-paper hover:bg-paper-muted text-ink font-medium px-5 py-3.5 text-base transition-colors min-h-[52px]"
        >
          <BookOpen className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
          <span>{tText(UI_COPY.home.browseCta, lang)}</span>
        </Link>
      </div>

      <div className="border-t border-border pt-6 flex items-start gap-2.5 text-sm text-ink-muted">
        <CheckCircle2
          className="h-4 w-4 text-forest shrink-0 mt-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <p>{tText(UI_COPY.home.stepsNote, lang)}</p>
      </div>
    </div>
  );
}
