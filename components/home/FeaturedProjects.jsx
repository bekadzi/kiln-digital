"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import { projects } from "@/lib/mockData/projects";

export default function FeaturedProjects() {
  const { t } = useLocale();
  const featured = projects.slice(0, 3);

  return (
    <section className="container-page py-20 border-t border-line dark:border-line-dark">
      <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
        <div className="max-w-xl">
          <SectionKicker>{t("nav.projects")}</SectionKicker>
          <h2 className="font-display text-3xl font-medium text-ink dark:text-ink-light">
            {t("home.workTitle")}
          </h2>
          <p className="mt-3 text-ink-dim dark:text-ink-lightDim">{t("home.workBody")}</p>
        </div>
        <Link
          href="/projects"
          className="flex items-center gap-1.5 text-sm font-medium text-accent hover:underline shrink-0"
        >
          {t("home.workCta")} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        {featured.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group rounded-sharp border border-line dark:border-line-dark overflow-hidden hover:border-accent/50 transition-colors"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 dark:bg-white/5">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink dark:text-ink-light">{p.title}</p>
                <ArrowUpRight
                  size={14}
                  className="text-ink-dim opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="mt-1 text-xs text-ink-dim dark:text-ink-lightDim">{p.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
