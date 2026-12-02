import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LogoMark } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleCard, ArticleMeta, DraftBadge } from "@/components/sections/ArticleCard";
import { ArticleCover } from "@/components/visuals/ArticleCover";
import { siteConfig } from "@/content/site";
import { getArticle, getArticles, getRelatedArticles, toSummary } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

/** Placeholder keeps the build valid when no articles are published yet; it resolves to a 404. */
const PLACEHOLDER = "__no-articles__";

export function generateStaticParams() {
  const slugs = getArticles().map((a) => ({ slug: a.slug }));
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updated ?? article.date,
    authors: [article.author],
    noIndex: article.draft,
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = getRelatedArticles(article).map(toSummary);
  const url = `${siteConfig.url}/insights/${article.slug}`;

  return (
    <>
      <article>
        <header className="bg-paper pt-10 pb-12 sm:pt-14">
          <div className="container-page">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[0.85rem] text-slate">
                <li>
                  <Link href="/" className="hover:text-navy hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/insights" className="hover:text-navy hover:underline">
                    Insights
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-navy">
                  {article.category}
                </li>
              </ol>
            </nav>
            <div className="mt-8 max-w-[52rem]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[0.9rem] font-semibold text-blue">{article.category}</span>
                {article.draft ? <DraftBadge /> : null}
              </div>
              <h1 className="mt-4 text-h1 font-extrabold">{article.title}</h1>
              <p className="mt-6 max-w-[60ch] text-lead text-slate">{article.description}</p>
              <div className="mt-8 flex items-center gap-4">
                <LogoMark className="size-11" />
                <div>
                  <p className="font-semibold text-navy">{article.author}</p>
                  <ArticleMeta article={article} />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-paper">
          <div className="container-page">
            <ArticleCover
              category={article.category}
              title={article.title}
              image={article.image}
              imageAlt={article.imageAlt}
              size="lg"
              priority
              className="aspect-[21/9] rounded-[var(--radius-panel)]"
            />
          </div>
        </div>

        <div className="bg-white py-14 sm:py-20">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-2">
              {article.draft ? (
                <p className="mb-10 rounded-[var(--radius-control)] bg-progress-50 px-4 py-3 text-[0.92rem] text-progress">
                  This article is an editorial draft. It is visible on preview builds only and is not published
                  on the live site.
                </p>
              ) : null}
              <div className="prose-hb" dangerouslySetInnerHTML={{ __html: article.html }} />

              <aside className="mt-16 rounded-[var(--radius-card)] bg-navy p-8 text-white/75 sm:p-10">
                <h2 className="text-[1.35rem] font-bold text-white">Hiring for a critical role?</h2>
                <p className="mt-3 max-w-[52ch]">
                  HireBridge360 helps businesses across India hire technology professionals, managers and
                  leaders. Tell us about the role and we&rsquo;ll get in touch.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/employers#hiring-form" variant="light">
                    Share Your Hiring Requirements
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="outline-light">
                    Talk to Our Team
                  </ButtonLink>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="bg-paper py-16 sm:py-20">
          <div className="container-page">
            <h2 id="related-heading" className="text-[1.6rem] font-bold tracking-[-0.02em]">
              Related articles
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          articleSection: article.category,
          mainEntityOfPage: url,
          url,
          image: article.image ? `${siteConfig.url}${article.image}` : `${url}/opengraph-image`,
          author: { "@type": "Organization", name: article.author, url: siteConfig.url },
          publisher: { "@id": `${siteConfig.url}/#organization` },
          inLanguage: "en-IN",
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
    </>
  );
}
