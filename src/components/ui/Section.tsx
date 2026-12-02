import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "white" | "navy";

export function Section({
  id,
  tone = "paper",
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-20 sm:py-28",
        tone === "paper" && "bg-paper",
        tone === "white" && "bg-white",
        tone === "navy" && "on-dark bg-navy text-white/80",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

/**
 * Section heading. Left-aligned by default, with an optional aside column
 * (supporting copy or an action) to the right on wide screens.
 */
export function SectionHeader({
  id,
  title,
  intro,
  aside,
  onDark,
  className,
  as: Tag = "h2",
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  onDark?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10",
        className,
      )}
    >
      <div className="lg:col-span-7">
        <Tag
          id={id}
          className={cn("text-h2 font-bold", onDark && "text-white")}
        >
          {title}
        </Tag>
        {intro ? (
          <p className={cn("mt-5 max-w-[60ch] text-lead", onDark ? "text-white/70" : "text-slate")}>
            {intro}
          </p>
        ) : null}
      </div>
      {aside ? <div className="lg:col-span-5 lg:justify-self-end">{aside}</div> : null}
    </div>
  );
}
