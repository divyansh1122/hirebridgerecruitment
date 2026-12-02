import { getArticle } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "HireBridge360 Insights article";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return ogImage({
    eyebrow: article ? `Insights: ${article.category}` : "HireBridge360 Insights",
    title: article?.title ?? "Insights for people who hire",
  });
}
