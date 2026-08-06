"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

const PAGE_SIZE = 6;
const CATEGORIES = ["Product", "Design", "Engineering", "Ops"];

export default function BlogList() {
  const { t } = useLocale();
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=30")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setPosts(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => p.title.toLowerCase().includes(q));
  }, [posts, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (status === "loading") {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-sharp border border-line dark:border-line-dark overflow-hidden animate-pulse"
          >
            <div className="aspect-[16/10] bg-ink/5 dark:bg-white/5" />
            <div className="p-4 space-y-2">
              <div className="h-3 w-3/4 bg-ink/10 dark:bg-white/10 rounded" />
              <div className="h-3 w-1/2 bg-ink/10 dark:bg-white/10 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <p className="py-16 text-center text-sm text-bad">{t("blog.loadError")}</p>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 rounded-sharp border border-line dark:border-line-dark px-3 py-2 w-full sm:w-72 mb-6">
        <Search size={14} className="text-ink-dim dark:text-ink-lightDim shrink-0" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          placeholder={t("blog.searchPlaceholder")}
          className="bg-transparent text-sm outline-none w-full placeholder:text-ink-dim/50 dark:placeholder:text-ink-lightDim/40"
        />
      </div>

      {pageItems.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-dim dark:text-ink-lightDim">
          {t("blog.empty")}
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pageItems.map((p) => (
            <Link
              key={p.id}
              href={`/blog/${p.id}`}
              className="group rounded-sharp border border-line dark:border-line-dark overflow-hidden hover:border-accent/50 transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink/5 dark:bg-white/5">
                <Image
                  src={`https://picsum.photos/seed/post-${p.id}/600/375`}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-mono text-accent mb-1.5">
                  {CATEGORIES[p.userId % CATEGORIES.length]}
                </p>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-ink dark:text-ink-light line-clamp-2">
                    {p.title}
                  </p>
                  <ArrowUpRight
                    size={14}
                    className="text-ink-dim opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5"
                  />
                </div>
                <p className="mt-2 text-xs text-ink-dim dark:text-ink-lightDim line-clamp-2">
                  {p.body}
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
            {t("blog.page")} {page} / {totalPages}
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
