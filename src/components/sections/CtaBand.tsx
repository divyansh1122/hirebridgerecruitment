import type { ReactNode } from "react";
import { LogoMark } from "@/components/layout/Logo";

/** Closing call to action used at the end of most pages. */
export function CtaBand({
  title,
  body,
  actions,
  id = "cta-heading",
}: {
  title: string;
  body: string;
  actions: ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className="bg-paper py-20 sm:py-24">
      <div className="container-page">
        <div className="on-dark relative overflow-hidden rounded-[var(--radius-panel)] bg-navy px-6 py-14 sm:px-14 sm:py-16">
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <svg
            aria-hidden="true"
            viewBox="0 0 600 300"
            className="absolute -right-24 -bottom-20 w-[560px] opacity-60 sm:-right-10"
          >
            <path d="M40 280C40 60 560 60 560 280" fill="none" stroke="#65B8FF" strokeOpacity="0.5" strokeWidth="2" />
            <path d="M120 280C120 130 480 130 480 280" fill="none" stroke="#4263EB" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="4 8" />
            <circle cx="300" cy="115" r="7" fill="#4263EB" />
            <circle cx="40" cy="280" r="6" fill="#65B8FF" />
            <circle cx="560" cy="280" r="6" fill="#65B8FF" />
          </svg>
          <div className="relative max-w-2xl">
            <LogoMark className="size-10" onDark />
            <h2 id={id} className="mt-7 text-h2 font-bold text-white">
              {title}
            </h2>
            <p className="mt-5 max-w-[56ch] text-lead text-white/70">{body}</p>
            <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
