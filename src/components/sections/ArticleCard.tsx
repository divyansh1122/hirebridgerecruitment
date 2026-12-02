import Link from "next/link";
import { ArticleCover } from "@/components/visuals/ArticleCover";
import type { ArticleSummary } from "@/lib/content";
import { cn, formatDate } from "@/lib/utils";

export type { ArticleSummary };

export function DraftBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex rounded-full bg-progress-50 px-2.5 py-1 text-[0.75rem] font-semibold text-progress", className)}>
      Editorial draft
    </span>
  );
}

export function ArticleMeta({ article, className }: { article: ArticleSummary; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.85rem] text-slate", className)}>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
      <span>{article.readingMinutes} min read</span>
    </p>
  );
}

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-lift)]">
      <ArticleCover category={article.category} title={article.title} image={article.image} imageAlt={article.imageAlt} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[0.82rem] font-semibold text-blue">{article.category}</span>
          {article.draft ? <DraftBadge /> : null}
        </div>
        <h3 className="mt-3 text-[1.15rem] leading-snug font-bold tracking-[-0.01em]">
          <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-blue">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[0.95rem] leading-relaxed text-slate">{article.description}</p>
        <div className="mt-6 border-t border-line pt-4">
          <p className="text-[0.85rem] font-medium text-navy">{article.author}</p>
          <ArticleMeta article={article} className="mt-1" />
        </div>
      </div>
    </article>
  );
}
