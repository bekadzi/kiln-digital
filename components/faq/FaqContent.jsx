"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import FaqAccordion from "./FaqAccordion";

export default function FaqContent() {
  const { t } = useLocale();

  return (
    <div className="container-page py-16">
      <div className="max-w-xl mb-10">
        <SectionKicker>{t("faq.kicker")}</SectionKicker>
        <h1 className="font-display text-4xl font-medium leading-tight text-ink dark:text-ink-light whitespace-pre-line">
          {t("faq.title")}
        </h1>
        <p className="mt-4 text-ink-dim dark:text-ink-lightDim">
          {t("faq.body")}{" "}
          <Link href="/contact" className="text-accent hover:underline">
            {t("faq.ctaLink")}
          </Link>
        </p>
      </div>

      <FaqAccordion />
    </div>
  );
}
