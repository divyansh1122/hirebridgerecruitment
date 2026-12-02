import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

/**
 * File-based content (Insights articles and job listings).
 * Markdown files live in /content and are edited through the CMS at /admin,
 * so new articles and openings never require a source code change.
 */

const CONTENT_ROOT = path.join(process.cwd(), "content");

/** Drafts are visible in development and on preview deployments only. */
export const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "true";

const marked = new Marked({ gfm: true, breaks: false });

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugifyHeading(text)}">${text}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.includes("hirebridge360.com");
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

function readCollection(dir: string) {
  const full = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f.toLowerCase() !== "readme.md")
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf8");
      const { data, content } = matter(raw);
      return { slug: file.replace(/\.md$/, ""), data, content };
    });
}

const asDate = (v: unknown): string | undefined => {
  if (!v) return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
};

/* ------------------------------ Insights ------------------------------ */

export const insightCategories = [
  "Recruitment Trends",
  "AI in Talent Acquisition",
  "Salary and Compensation Trends",
  "Startup Hiring",
  "Leadership Recruitment",
  "Technology Hiring",
  "Talent Market Insights",
  "Employer Branding",
  "Workforce and HR Technology",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: InsightCategory;
  date: string;
  updated?: string;
  author: string;
  authorRole?: string;
  featured: boolean;
  draft: boolean;
  image?: string;
  imageAlt?: string;
  readingMinutes: number;
  html: string;
};

let articleCache: Article[] | null = null;

function loadArticles(): Article[] {
  if (articleCache && process.env.NODE_ENV === "production") return articleCache;
  const items = readCollection("insights").map(({ slug, data, content }) => {
    const words = content.split(/\s+/).filter(Boolean).length;
    const category = insightCategories.includes(data.category)
      ? (data.category as InsightCategory)
      : "Recruitment Trends";
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      category,
      date: asDate(data.date) ?? "2026-01-01",
      updated: asDate(data.updated),
      author: String(data.author ?? "HireBridge360 Editorial Team"),
      authorRole: data.authorRole ? String(data.authorRole) : undefined,
      featured: Boolean(data.featured),
      draft: data.status !== "published",
      image: data.image ? String(data.image) : undefined,
      imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
      readingMinutes: Math.max(1, Math.round(words / 220)),
      html: marked.parse(content) as string,
    } satisfies Article;
  });
  items.sort((a, b) => (a.date < b.date ? 1 : -1));
  articleCache = items;
  return items;
}

/** Articles visible in the current environment, newest first. */
export function getArticles() {
  return loadArticles().filter((a) => showDrafts || !a.draft);
}

/** Published articles only, for the sitemap and structured data. */
export function getPublishedArticles() {
  return loadArticles().filter((a) => !a.draft);
}

export function getArticle(slug: string) {
  return getArticles().find((a) => a.slug === slug);
}

/** Article without its rendered body, for listings and client components. */
export type ArticleSummary = Omit<Article, "html">;
export function toSummary(article: Article): ArticleSummary {
  const { html, ...rest } = article;
  void html;
  return rest;
}

export function getRelatedArticles(article: Article, limit = 3) {
  const others = getArticles().filter((a) => a.slug !== article.slug);
  const same = others.filter((a) => a.category === article.category);
  const rest = others.filter((a) => a.category !== article.category);
  return [...same, ...rest].slice(0, limit);
}

/* -------------------------------- Jobs -------------------------------- */

export type Job = {
  slug: string;
  title: string;
  company: string;
  location: string;
  experience: string;
  employmentType: string;
  posted: string;
  html: string;
};

/**
 * Only listings with `status: open` are shown. GUARDRAIL: never publish a
 * listing unless it is a verified, live opening.
 */
export function getOpenJobs(): Job[] {
  return readCollection("jobs")
    .filter(({ data }) => data.status === "open")
    .map(({ slug, data, content }) => ({
      slug,
      title: String(data.title ?? slug),
      company: String(data.company ?? "Confidential"),
      location: String(data.location ?? ""),
      experience: String(data.experience ?? ""),
      employmentType: String(data.employmentType ?? "Full-time"),
      posted: asDate(data.posted) ?? "",
      html: marked.parse(content) as string,
    }))
    .sort((a, b) => (a.posted < b.posted ? 1 : -1));
}
