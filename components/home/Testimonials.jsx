"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import { testimonials } from "@/lib/mockData/team";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const { t } = useLocale();

  return (
    <section className="container-page py-20 border-t border-line dark:border-line-dark">
      <div className="max-w-xl mb-10">
        <SectionKicker>Testimonials</SectionKicker>
        <h2 className="font-display text-3xl font-medium text-ink dark:text-ink-light">
          {t("home.testimonialTitle")}
        </h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {testimonials.map((tm) => (
          <div key={tm.name} className="rounded-sharp border border-line dark:border-line-dark p-5">
            <Quote size={18} className="text-accent mb-3" />
            <p className="text-sm text-ink dark:text-ink-light leading-relaxed">"{tm.quote}"</p>
            <p className="mt-4 text-xs font-medium text-ink dark:text-ink-light">{tm.name}</p>
            <p className="text-xs text-ink-dim dark:text-ink-lightDim">{tm.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
