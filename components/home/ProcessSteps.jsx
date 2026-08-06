"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import { process } from "@/lib/mockData/team";

export default function ProcessSteps() {
  const { t } = useLocale();

  return (
    <section className="container-page py-20 border-t border-line dark:border-line-dark">
      <div className="max-w-xl mb-10">
        <SectionKicker>Process</SectionKicker>
        <h2 className="font-display text-3xl font-medium text-ink dark:text-ink-light">
          {t("home.processTitle")}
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
  );
}
