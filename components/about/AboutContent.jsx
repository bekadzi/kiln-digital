"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import TeamGrid from "@/components/about/TeamGrid";
import { values } from "@/lib/mockData/team";

export default function AboutContent() {
  const { t } = useLocale();

  return (
    <>
      <section className="border-b border-line dark:border-line-dark grid-texture">
        <div className="container-page py-20">
          <SectionKicker>{t("about.kicker")}</SectionKicker>
          <h1 className="font-display text-4xl sm:text-5xl font-medium leading-[1.1] text-ink dark:text-ink-light max-w-2xl whitespace-pre-line">
            {t("about.title")}
          </h1>
          <p className="mt-6 max-w-xl text-ink-dim dark:text-ink-lightDim leading-relaxed">
            {t("about.body")}
          </p>
        </div>
      </section>

      <section className="container-page py-20 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="font-display text-2xl font-medium text-ink dark:text-ink-light">
            {t("about.missionTitle")}
          </h2>
          <p className="mt-4 text-ink-dim dark:text-ink-lightDim leading-relaxed">
            {t("about.missionBody")}
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium text-ink dark:text-ink-light mb-4">
            {t("about.valuesTitle")}
          </h2>
          <div className="space-y-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-sharp border border-line dark:border-line-dark p-4">
                <p className="text-sm font-medium text-ink dark:text-ink-light">{v.title}</p>
                <p className="mt-1 text-xs text-ink-dim dark:text-ink-lightDim leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 border-t border-line dark:border-line-dark">
        <div className="max-w-xl mb-10">
          <h2 className="font-display text-2xl font-medium text-ink dark:text-ink-light">
            {t("about.teamTitle")}
          </h2>
          <p className="mt-2 text-ink-dim dark:text-ink-lightDim">{t("about.teamBody")}</p>
        </div>
        <TeamGrid />
      </section>
    </>
  );
}
