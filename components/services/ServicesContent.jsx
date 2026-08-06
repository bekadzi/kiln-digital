"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import Button from "@/components/ui/Button";
import { services, serviceIcons } from "@/lib/mockData/services";
import { process } from "@/lib/mockData/team";
import { ArrowRight } from "lucide-react";

export default function ServicesContent() {
  const { t } = useLocale();

  return (
    <>
      <section className="border-b border-line dark:border-line-dark grid-texture">
        <div className="container-page py-20">
          <SectionKicker>{t("services.kicker")}</SectionKicker>
          <h1 className="font-display text-4xl sm:text-5xl font-medium leading-[1.1] text-ink dark:text-ink-light max-w-2xl whitespace-pre-line">
            {t("services.title")}
          </h1>
          <p className="mt-6 max-w-xl text-ink-dim dark:text-ink-lightDim leading-relaxed">
            {t("services.body")}
          </p>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <div
                key={s.id}
                className="rounded-sharp border border-line dark:border-line-dark p-6"
              >
                <div className="grid h-10 w-10 place-items-center rounded-sharp bg-accent-dim text-accent dark:bg-accent/15 mb-4">
                  <Icon size={18} />
                </div>
                <p className="text-base font-medium text-ink dark:text-ink-light">{s.title}</p>
                <p className="mt-2 text-sm text-ink-dim dark:text-ink-lightDim leading-relaxed">
                  {s.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-page py-20 border-t border-line dark:border-line-dark">
        <div className="max-w-xl mb-10">
          <SectionKicker>Process</SectionKicker>
          <h2 className="font-display text-3xl font-medium text-ink dark:text-ink-light">
            {t("services.processTitle")}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.map((p) => (
            <div key={p.step} className="rounded-sharp border border-line dark:border-line-dark p-5">
              <span className="font-mono text-xs text-accent">{p.step}</span>
              <p className="mt-3 text-sm font-medium text-ink dark:text-ink-light">{p.title}</p>
              <p className="mt-1.5 text-xs text-ink-dim dark:text-ink-lightDim leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line dark:border-line-dark bg-ink dark:bg-black grid-texture">
        <div className="container-page py-16 text-center">
          <h2 className="font-display text-3xl font-medium text-ink-light">
            {t("services.ctaTitle")}
          </h2>
          <p className="mt-3 text-ink-lightDim max-w-md mx-auto">{t("services.ctaBody")}</p>
          <div className="mt-7">
            <Button href="/contact">
              {t("services.ctaButton")} <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
