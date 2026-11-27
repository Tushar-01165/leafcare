"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { UI_COPY, tText } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  const navItems = [
    { href: "/", label: tText(UI_COPY.nav.home, lang) },
    { href: "/diagnose", label: tText(UI_COPY.nav.diagnose, lang) },
    { href: "/library", label: tText(UI_COPY.nav.library, lang) },
  ];

  return (
    <header className="border-b border-border bg-cream/95">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink hover:text-forest transition-colors"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-paper text-forest">
            <Sprout className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-editorial text-xl font-medium tracking-tight">
            {tText(UI_COPY.brand.name, lang)}
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-forest-tint text-forest"
                      : "text-ink-muted hover:text-ink hover:bg-paper-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            role="group"
            aria-label={tText(UI_COPY.nav.langLabel, lang)}
            className="inline-flex rounded-md border border-border-strong bg-paper p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-forest text-paper"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                lang === "hi"
                  ? "bg-forest text-paper"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
