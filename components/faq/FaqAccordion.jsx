"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { faqItems } from "@/lib/mockData/faq";

export default function FaqAccordion() {
  const { locale } = useLocale();
  const items = faqItems[locale] || faqItems.en;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-2xl divide-y divide-line dark:divide-line-dark border-t border-b border-line dark:border-line-dark">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpenIndex(open ? -1 : i)}
              className="w-full flex items-center justify-between gap-4 py-4 text-left"
            >
              <span className="text-sm font-medium text-ink dark:text-ink-light">{item.q}</span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-ink-dim dark:text-ink-lightDim transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            {open && (
              <p className="pb-4 text-sm text-ink-dim dark:text-ink-lightDim leading-relaxed">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
