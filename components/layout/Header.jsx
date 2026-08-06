"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, Menu, X, Moon, Sun, Globe } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useTheme } from "@/context/ThemeContext";

export default function Header() {
  const { t, locale, setLocale, mounted } = useLocale();
  const { theme, toggleTheme, mounted: themeMounted } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/projects", label: t("nav.projects") },
    { href: "/blog", label: t("nav.blog") },
    { href: "/faq", label: t("nav.faq") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line dark:border-line-dark bg-surface/90 dark:bg-surface-darkDim/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-sharp bg-accent text-white">
            <Boxes size={16} strokeWidth={2.5} />
          </div>
          <span className="font-display font-medium text-[15px] tracking-tight text-ink dark:text-ink-light">
            Kiln Digital
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 rounded-sharp text-sm transition-colors ${
                  active
                    ? "text-accent font-medium"
                    : "text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => setLocale(locale === "en" ? "ge" : "en")}
            className="flex items-center gap-1.5 rounded-sharp border border-line dark:border-line-dark px-2.5 py-1.5 text-xs font-medium text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light hover:border-ink/30 dark:hover:border-ink-light/30"
          >
            <Globe size={13} />
            {mounted ? locale.toUpperCase() : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-8 w-8 place-items-center rounded-sharp border border-line dark:border-line-dark text-ink-dim dark:text-ink-lightDim hover:text-ink dark:hover:text-ink-light hover:border-ink/30 dark:hover:border-ink-light/30"
          >
            {themeMounted && theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link
            href="/contact"
            className="rounded-sharp bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark transition-colors"
          >
            {t("nav.cta")}
          </Link>
        </div>

        <button
          className="lg:hidden grid h-9 w-9 place-items-center rounded-sharp border border-line dark:border-line-dark text-ink dark:text-ink-light"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line dark:border-line-dark bg-surface dark:bg-surface-darkDim">
          <div className="container-page py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-sharp text-sm text-ink dark:text-ink-light hover:bg-ink/5 dark:hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 px-3 pt-3">
              <button
                onClick={() => setLocale(locale === "en" ? "ge" : "en")}
                className="flex items-center gap-1.5 rounded-sharp border border-line dark:border-line-dark px-2.5 py-1.5 text-xs font-medium text-ink-dim dark:text-ink-lightDim"
              >
                <Globe size={13} /> {mounted ? locale.toUpperCase() : "EN"}
              </button>
              <button
                onClick={toggleTheme}
                className="grid h-8 w-8 place-items-center rounded-sharp border border-line dark:border-line-dark text-ink-dim dark:text-ink-lightDim"
              >
                {themeMounted && theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
