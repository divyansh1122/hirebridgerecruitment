import {
  BarChart3,
  BrainCircuit,
  Code2,
  Crown,
  IndianRupee,
  Megaphone,
  Rocket,
  TrendingUp,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import type { InsightCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

const categoryIcon: Record<InsightCategory, typeof TrendingUp> = {
  "Recruitment Trends": TrendingUp,
  "AI in Talent Acquisition": BrainCircuit,
  "Salary and Compensation Trends": IndianRupee,
  "Startup Hiring": Rocket,
  "Leadership Recruitment": Crown,
  "Technology Hiring": Code2,
  "Talent Market Insights": BarChart3,
  "Employer Branding": Megaphone,
  "Workforce and HR Technology": Workflow,
};

const variants = [
  "from-navy via-navy-800 to-navy-700",
  "from-navy-900 via-navy to-blue-600",
  "from-navy-800 via-navy-700 to-navy",
];

/**
 * Generated editorial cover. Used when an article has no featured image, so
 * the site never needs stock photography.
 */
export function ArticleCover({
  category,
  title,
  image,
  imageAlt,
  className,
  size = "md",
  priority,
}: {
  category: InsightCategory;
  title: string;
  image?: string;
  imageAlt?: string;
  className?: string;
  size?: "md" | "lg";
  priority?: boolean;
}) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-navy", className)}>
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          priority={priority}
          sizes={size === "lg" ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }
  const Icon = categoryIcon[category];
  const seed = [...title].reduce((a, c) => a + c.charCodeAt(0), 0);
  const variant = variants[seed % variants.length];
  const shift = (seed % 5) * 8;

  return (
    <div
      role="img"
      aria-label={`${category} cover illustration`}
      className={cn("relative overflow-hidden bg-gradient-to-br", variant, className)}
    >
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-70" />
      <svg aria-hidden="true" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <path d={`M-20 ${250 - shift}C${80 + shift} ${40 + shift} ${300 - shift} ${40 + shift} 420 ${250 - shift}`} fill="none" stroke="#65B8FF" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d={`M40 260C${120 + shift} ${110} ${280 - shift} 110 360 260`} fill="none" stroke="#4263EB" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="3 6" />
        <circle cx={200} cy={92 + shift / 2} r="5" fill="#65B8FF" />
      </svg>
      <span
        className={cn(
          "absolute grid place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur",
          size === "lg" ? "top-8 left-8 size-16" : "top-5 left-5 size-11",
        )}
      >
        <Icon className={size === "lg" ? "size-7" : "size-5"} aria-hidden="true" />
      </span>
    </div>
  );
}
