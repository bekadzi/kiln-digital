"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import { services, serviceIcons } from "@/lib/mockData/services";

export default function ServicesPreview() {
  const { t } = useLocale();

  return (
    <section className="container-page py-20">
      <div className="max-w-xl mb-10">
        <SectionKicker>{t("nav.services")}</SectionKicker>
        <h2 className="font-display text-3xl font-medium text-ink dark:text-ink-light">
          {t("home.servicesTitle")}
        </h2>
        <p className="mt-3 text-ink-dim dark:text-ink-lightDim">{t("home.servicesBody")}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => {
          const Icon = serviceIcons[s.icon];
          return (
            <div
              key={s.id}
              className="rounded-sharp border border-line dark:border-line-dark p-5 hover:border-accent/50 transition-colors"
            >
              <div className="grid h-9 w-9 place-items-center rounded-sharp bg-accent-dim text-accent dark:bg-accent/15 mb-4">
                <Icon size={17} />
              </div>
              <p className="text-sm font-medium text-ink dark:text-ink-light">{s.title}</p>
              <p className="mt-1.5 text-xs text-ink-dim dark:text-ink-lightDim leading-relaxed">
                {s.summary}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
