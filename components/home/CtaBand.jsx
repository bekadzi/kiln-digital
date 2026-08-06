"use client";

import { useLocale } from "@/context/LocaleContext";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function CtaBand() {
  const { t } = useLocale();

  return (
    <section className="border-t border-line dark:border-line-dark bg-ink dark:bg-black grid-texture">
      <div className="container-page py-16 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink-light">
          {t("home.ctaTitle")}
        </h2>
        <p className="mt-3 text-ink-lightDim max-w-md mx-auto">{t("home.ctaBody")}</p>
        <div className="mt-7">
          <Button href="/contact">
            {t("home.ctaButton")} <ArrowRight size={15} />
          </Button>
        </div>
      </div>
    </section>
  );
}
