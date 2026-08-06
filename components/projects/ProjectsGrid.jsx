"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import SectionKicker from "@/components/ui/SectionKicker";
import { projects } from "@/lib/mockData/projects";

const PAGE_SIZE = 6;

export default function ProjectsGrid() {
  const { t } = useLocale();
  const categories = ["all", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
      const matchesCategory = category === "all" || p.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateQuery(v) {
    setQuery(v);
    setPage(1);
  }
  function updateCategory(c) {
    setCategory(c);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 rounded-sharp border border-line dark:border-line-dark px-3 py-2 w-full sm:w-72">
          <Search size={14} className="text-ink-dim dark:text-ink-lightDim shrink-0" />
          <input
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder={t("projects.searchPlaceholder")}
            className="bg-transparent text-sm outline-none w-full placeholder:text-ink-dim/50 dark:placeholder:text-ink-lightDim/40"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => updateCategory(c)}
              className={`rounded-sharp border px-3 py-1.5 text-xs font-medium transition-colors ${
                category === c
                  ? "border-accent bg-accent-dim text-accent dark:bg-accent/15"
                  : "border-line dark:border-line-dark text-ink-dim dark:text-ink-lightDim hover:border-ink/30 dark:hover:border-ink-light/30"
              }`}
            >
              {c === "all" ? t("projects.filterAll") : c}
            </button>
          ))}
        </div>
      </div>

      {pageItems.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-dim dark:text-ink-lightDim">
          {t("projects.empty")}
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pageItems.map((p) => (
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
                <p className="mt-1 text-xs text-ink-dim dark:text-ink-lightDim">
                  {p.category} · {p.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="grid h-8 w-8 place-items-center rounded-sharp border border-line dark:border-line-dark disabled:opacity-30 text-ink-dim dark:text-ink-lightDim"
          >
            <ChevronLeft size={15} />
          </button>
          <span className="text-xs font-mono text-ink-dim dark:text-ink-lightDim">
            {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="grid h-8 w-8 place-items-center rounded-sharp border border-line dark:border-line-dark disabled:opacity-30 text-ink-dim dark:text-ink-lightDim"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
