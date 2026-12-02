"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { ArticleCard, type ArticleSummary } from "./ArticleCard";

/** Category filter and article grid for the Insights listing. */
export function InsightsBrowser({ articles, categories }: { articles: ArticleSummary[]; categories: readonly string[] }) {
  const [category, setCategory] = useState<string>("All");
  const available = useMemo(() => categories.filter((c) => articles.some((a) => a.category === c)), [articles, categories]);
  const shown = category === "All" ? articles : articles.filter((a) => a.category === category);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {["All", ...available].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors",
              category === c ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-line hover:ring-navy/30",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "article" : "articles"}
        {category === "All" ? "" : ` in ${category}`}
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <li key={a.slug}>
            <ArticleCard article={a} />
          </li>
        ))}
      </ul>
    </div>
  );
}
