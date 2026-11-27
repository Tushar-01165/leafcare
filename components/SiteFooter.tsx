"use client";

import { useLanguage } from "./LanguageProvider";
import { UI_COPY, tText } from "@/lib/i18n";

export function SiteFooter() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-border bg-cream mt-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 text-xs text-ink-muted flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p>{tText(UI_COPY.footer.note, lang)}</p>
        <p className="italic">{tText(UI_COPY.brand.tagline, lang)}</p>
      </div>
    </footer>
  );
}
