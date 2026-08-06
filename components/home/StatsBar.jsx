"use client";

import { useLocale } from "@/context/LocaleContext";
import { stats } from "@/lib/mockData/team";

export default function StatsBar() {
  const { t } = useLocale();

  return (
    <section className="border-b border-line dark:border-line-dark">
      <div className="container-page grid grid-cols-2 sm:grid-cols-4 divide-x divide-line dark:divide-line-dark">
        {stats.map((s) => (
          <div key={s.key} className="py-8 px-4 sm:px-6 first:pl-0">
            <p className="font-display text-3xl font-medium tabular text-ink dark:text-ink-light">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-ink-dim dark:text-ink-lightDim">{t(`home.${s.key}`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
