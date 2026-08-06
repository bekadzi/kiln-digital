"use client";

import { useLocale } from "@/context/LocaleContext";
import Button from "@/components/ui/Button";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <div className="container-page py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-display text-3xl font-medium text-ink dark:text-ink-light">
        {t("notFound.title")}
      </h1>
      <p className="mt-3 text-ink-dim dark:text-ink-lightDim">{t("notFound.body")}</p>
      <div className="mt-7">
        <Button href="/">{t("notFound.cta")}</Button>
      </div>
    </div>
  );
}
