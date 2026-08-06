"use client";

import Link from "next/link";
import { Boxes } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export default function Footer() {
  const { t } = useLocale();

  const sitemap = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/projects", label: t("nav.projects") },
  ];
  const resources = [
    { href: "/blog", label: t("nav.blog") },
    { href: "/faq", label: t("nav.faq") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="border-t border-line dark:border-line-dark mt-20">
      <div className="container-page py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-sharp bg-accent text-white">
              <Boxes size={16} strokeWidth={2.5} />
            </div>
            <span className="font-display font-medium text-ink dark:text-ink-light">
              Kiln Digital
            </span>
          </div>
          <p className="mt-3 text-sm text-ink-dim dark:text-ink-lightDim max-w-xs leading-relaxed">
            {t("footer.tagline")}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-dim/70 dark:text-ink-lightDim/60 mb-3">
            {t("footer.company")}
          </p>
          <ul className="space-y-2">
            {sitemap.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-dim/70 dark:text-ink-lightDim/60 mb-3">
            {t("footer.resources")}
          </p>
          <ul className="space-y-2">
            {resources.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line dark:border-line-dark">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs font-mono text-ink-dim/70 dark:text-ink-lightDim/60">
            © {new Date().getFullYear()} Kiln Digital. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
