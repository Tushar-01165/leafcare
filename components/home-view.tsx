"use client";

import Link from "next/link";
import { ArrowRight, ClipboardCheck, ListChecks, Sprout } from "lucide-react";
import { BotanicalMark } from "@/components/botanical-mark";
import { primaryButton, secondaryButton } from "@/components/ui";
import { plants } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function HomeView() {
  const { t, L } = useI18n();

  const steps = [
    {
      icon: Sprout,
      title: t("home.step1Title"),
      text: t("home.step1Text"),
    },
    {
      icon: ListChecks,
      title: t("home.step2Title"),
      text: t("home.step2Text"),
    },
    {
      icon: ClipboardCheck,
      title: t("home.step3Title"),
      text: t("home.step3Text"),
    },
  ];

  return (
    <div className="wrap">
      <section className="grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7 lg:pr-10">
          <p className="eyebrow">{t("home.eyebrow")}</p>
          <h1 className="mt-5 max-w-xl text-[38px] leading-[1.08] sm:text-[52px] lg:text-[58px]">
            {t("home.title")}
          </h1>
          <p className="mt-6 max-w-lg text-[16px] leading-7 text-ink/75 sm:text-[17px]">
            {t("home.lede")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/diagnose" className={primaryButton}>
              {t("home.cta")}
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link href="/library" className={secondaryButton}>
              {t("home.secondary")}
            </Link>
          </div>

          <p className="mt-5 text-[12.5px] leading-5 text-ink/60">{t("home.note")}</p>
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-[300px] border border-rule bg-card p-6 sm:max-w-[330px] lg:ml-auto lg:mr-0">
            <BotanicalMark className="h-auto w-full text-forest" />
            <figcaption className="mt-4 border-t border-rule pt-3 text-[11px] uppercase tracking-[0.14em] text-moss">
              Plate 01 · Solanum lycopersicum
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="how-title" className="border-t border-rule py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 id="how-title" className="text-2xl">
              {t("home.howTitle")}
            </h2>
          </div>
          <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-9 lg:gap-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="border-t border-rule pt-5 sm:border-t-0 sm:pt-0">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-[13px] text-clay-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon aria-hidden="true" className="h-[18px] w-[18px] text-forest" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-3 text-[17px] leading-6">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-ink/70">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="index-title" className="grid gap-10 border-t border-rule py-14 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id="index-title" className="text-2xl">
            {t("home.indexTitle")}
          </h2>
          <p className="mt-3 max-w-[24ch] text-[13px] leading-6 text-ink/60">
            {t("home.indexNote")}
          </p>
        </div>
        <ul className="lg:col-span-6">
          {plants.map((plant, index) => (
            <li key={plant.id} className="border-b border-rule first:border-t">
              <Link
                href={`/library#${plant.id}`}
                className="flex min-h-[56px] items-baseline justify-between gap-4 py-3.5 transition-colors hover:text-forest"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-serif text-[12px] text-clay-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-[19px]">{L(plant.name)}</span>
                </span>
                <span className="text-right text-[12px] italic text-ink/55">
                  {plant.scientificName}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-moss">
            {t("home.honestyTitle")}
          </p>
          <p className="mt-3 text-[13px] leading-6 text-ink/70">{t("home.honestyText")}</p>
        </div>
      </section>
    </div>
  );
}
