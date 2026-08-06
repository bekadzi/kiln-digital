"use client";

import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import ContactForm from "./ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactContent() {
  const { t } = useLocale();

  return (
    <div className="container-page py-16">
      <div className="max-w-xl mb-12">
        <SectionKicker>{t("contact.kicker")}</SectionKicker>
        <h1 className="font-display text-4xl font-medium leading-tight text-ink dark:text-ink-light whitespace-pre-line">
          {t("contact.title")}
        </h1>
        <p className="mt-4 text-ink-dim dark:text-ink-lightDim leading-relaxed">
          {t("contact.body")}
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-sharp border border-line dark:border-line-dark p-5">
            <p className="text-sm font-medium text-ink dark:text-ink-light mb-4">
              {t("contact.officeTitle")}
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-ink-dim dark:text-ink-lightDim">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                {t("contact.address")}
              </li>
              <li className="flex items-center gap-2.5 text-ink-dim dark:text-ink-lightDim">
                <Mail size={15} className="shrink-0" />
                {t("contact.email")}
              </li>
              <li className="flex items-center gap-2.5 text-ink-dim dark:text-ink-lightDim">
                <Phone size={15} className="shrink-0" />
                {t("contact.phone")}
              </li>
            </ul>
          </div>

          <div className="rounded-sharp border border-line dark:border-line-dark overflow-hidden aspect-[4/3]">
            <iframe
              title="Office location"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Rustaveli+Avenue+14+Tbilisi+Georgia&output=embed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
