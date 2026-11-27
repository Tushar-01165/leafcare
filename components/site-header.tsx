"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Leaf } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();

  const links = [
    { href: "/diagnose", label: t("nav.diagnose") },
    { href: "/library", label: t("nav.library") },
  ];

  return (
    <header className="border-b border-rule bg-paper">
      <div className="wrap flex items-center justify-between gap-4 py-4 sm:py-5">
        <Link
          href="/"
          aria-label={t("nav.home")}
          className="flex items-center gap-2.5 text-forest-deep"
        >
          <Leaf aria-hidden="true" className="h-5 w-5 text-forest" strokeWidth={1.5} />
          <span className="font-serif text-[22px] leading-none tracking-tight">
            {t("brand.name")}
          </span>
        </Link>

        <nav aria-label={t("brand.line")} className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded px-2.5 text-[13px] transition-colors sm:px-3 sm:text-sm ${
                  active
                    ? "font-medium text-forest-deep underline decoration-forest decoration-2 underline-offset-[7px]"
                    : "text-ink/70 hover:text-forest-deep"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <span aria-hidden="true" className="mx-1 h-5 w-px bg-rule" />

          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            aria-label={t("lang.label")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded px-2 text-[13px] text-ink/70 transition-colors hover:text-forest-deep"
          >
            <Languages aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            <span>{t("lang.other")}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
