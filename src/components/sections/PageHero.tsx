import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Hero used by inner pages: breadcrumb, H1, lead, actions and an optional
 * visual on the right. The breadcrumb doubles as BreadcrumbList structured data.
 */
export function PageHero({
  title,
  lead,
  crumb,
  path,
  actions,
  visual,
  tone = "paper",
  children,
}: {
  title: ReactNode;
  lead: ReactNode;
  crumb: string;
  path: string;
  actions?: ReactNode;
  visual?: ReactNode;
  tone?: "paper" | "navy";
  children?: ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        dark ? "on-dark bg-navy text-white/75" : "bg-paper",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,black,transparent)]",
          dark ? "bg-grid-dark" : "bg-grid",
        )}
      />
      <div className="container-page relative grid gap-12 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className={cn(visual ? "lg:col-span-6" : "lg:col-span-9")}>
          <nav aria-label="Breadcrumb">
            <ol className={cn("flex items-center gap-2 text-[0.85rem]", dark ? "text-white/55" : "text-slate")}>
              <li>
                <Link href="/" className={cn("hover:underline", dark ? "hover:text-white" : "hover:text-navy")}>
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className={dark ? "text-white/85" : "text-navy"}>
                {crumb}
              </li>
            </ol>
          </nav>
          <h1 className={cn("mt-6 text-h1 font-extrabold", dark && "text-white")}>{title}</h1>
          <p className={cn("mt-6 max-w-[58ch] text-lead", dark ? "text-white/70" : "text-slate")}>{lead}</p>
          {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
          {children}
        </div>
        {visual ? <div className="lg:col-span-6">{visual}</div> : null}
      </div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: crumb, path },
        ])}
      />
    </section>
  );
}
