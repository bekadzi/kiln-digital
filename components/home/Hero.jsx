"use client";

import { useLocale } from "@/context/LocaleContext";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden border-b border-line dark:border-line-dark grid-texture">
      <div className="container-page py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
          {t("home.heroKicker")}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-ink dark:text-ink-light max-w-3xl whitespace-pre-line">
          {t("home.heroTitle")}
        </h1>
        <p className="mt-6 max-w-xl text-base sm:text-lg text-ink-dim dark:text-ink-lightDim leading-relaxed">
          {t("home.heroBody")}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="/projects">
            {t("home.heroCta")} <ArrowRight size={15} />
          </Button>
          <Button href="/contact" variant="secondary">
            {t("home.heroCtaSecondary")}
          </Button>
        </div>
      </div>
    </section>
  );
}
