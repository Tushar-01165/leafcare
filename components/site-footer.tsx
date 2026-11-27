"use client";

import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="mt-20 border-t border-rule">
      <div className="wrap flex flex-col gap-2 py-8 text-[12.5px] leading-6 text-ink/60 sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          <span className="font-serif text-sm text-forest-deep">{t("brand.name")}</span>
          <span aria-hidden="true"> · </span>
          {t("footer.note")}
        </p>
        <p className="max-w-sm sm:text-right">{t("footer.disclaimer")}</p>
      </div>
    </footer>
  );
}
