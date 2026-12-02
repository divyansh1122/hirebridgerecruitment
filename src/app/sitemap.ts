import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { getPublishedArticles } from "@/lib/content";

const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/employers", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/products", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/candidates", priority: 0.7, changeFrequency: "weekly" },
  { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  return [
    ...routes.map((r) => ({
      url: `${siteConfig.url}${r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...articles.map((a) => ({
      url: `${siteConfig.url}/insights/${a.slug}`,
      lastModified: a.updated ?? a.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
