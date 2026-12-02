import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArticleMeta, DraftBadge } from "@/components/sections/ArticleCard";
import { InsightsBrowser } from "@/components/sections/InsightsBrowser";
import { PageHero } from "@/components/sections/PageHero";
import { ArticleCover } from "@/components/visuals/ArticleCover";
import { getArticles, insightCategories, toSummary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights on Recruitment, Hiring and Talent",
  description:
    "Practical perspectives on recruitment trends, technology hiring, leadership recruitment, startup hiring and AI in talent acquisition from the HireBridge360 team.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getArticles();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles
    .filter((a) => a.slug !== featured?.slug)
    .map(toSummary);

  return (
    <>
      <PageHero
        crumb="Insights"
        path="/insights"
        title="Insights for people who hire."
        lead="Practical perspectives on recruitment, hiring strategy and the talent market, written from the work of finding and hiring great people."
      />

      <div className="bg-white py-16 sm:py-20">
        <div className="container-page">
          {!featured ? (
            <div className="rounded-[var(--radius-panel)] bg-paper p-10 text-center ring-1 ring-line sm:p-16">
              <h2 className="text-h3 font-bold">Our first articles are on their way.</h2>
              <p className="mx-auto mt-3 max-w-[50ch] text-slate">
                We&rsquo;re preparing practical guides on technology hiring, leadership recruitment and AI in talent
                acquisition. In the meantime, tell us what you&rsquo;re hiring for.
              </p>
              <ButtonLink href="/contact" className="mt-8">
                Talk to Our Team
              </ButtonLink>
            </div>
          ) : (
            <>
              <h2 className="sr-only">Featured article</h2>
              <article className="group relative grid overflow-hidden rounded-[var(--radius-panel)] bg-paper ring-1 ring-line lg:grid-cols-2">
                <ArticleCover
                  category={featured.category}
                  title={featured.title}
                  image={featured.image}
                  imageAlt={featured.imageAlt}
                  size="lg"
                  priority
                  className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
                />
                <div className="flex flex-col justify-center p-7 sm:p-12">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[0.85rem] font-semibold text-blue">Featured: {featured.category}</span>
                    {featured.draft ? <DraftBadge /> : null}
                  </div>
                  <h3 className="mt-4 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2.1rem]">
                    <Link href={`/insights/${featured.slug}`} className="after:absolute after:inset-0 group-hover:text-blue">
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="mt-4 leading-relaxed text-slate">{featured.description}</p>
                  <p className="mt-7 text-[0.9rem] font-medium text-navy">{featured.author}</p>
                  <ArticleMeta article={featured} className="mt-1" />
                </div>
              </article>

              {rest.length > 0 ? (
                <section aria-labelledby="all-articles" className="mt-20">
                  <h2 id="all-articles" className="mb-8 text-[1.6rem] font-bold tracking-[-0.02em]">
                    All articles
                  </h2>
                  <InsightsBrowser articles={rest} categories={insightCategories} />
                </section>
              ) : null}
            </>
          )}
        </div>
      </div>
    </>
  );
}
