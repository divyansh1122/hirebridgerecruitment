import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { type ProductStatus, statusMeta } from "@/content/products";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-chip)] px-2.5 py-1 text-[0.8rem] font-medium leading-none",
        tone === "neutral" && "bg-white text-ink ring-1 ring-inset ring-line",
        tone === "blue" && "bg-blue-50 text-blue",
        tone === "dark" && "bg-white/8 text-white/85 ring-1 ring-inset ring-white/12",
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusStyles: Record<ProductStatus, string> = {
  available: "bg-available-50 text-available",
  "in-development": "bg-progress-50 text-progress",
  "coming-soon": "bg-planned-50 text-planned",
};

const statusDots: Record<ProductStatus, string> = {
  available: "bg-available",
  "in-development": "bg-progress",
  "coming-soon": "border border-planned bg-transparent",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-chip)] px-2.5 py-1 text-[0.78rem] font-semibold leading-none",
        statusStyles[status],
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", statusDots[status])} aria-hidden="true" />
      {statusMeta[status].label}
    </span>
  );
}
