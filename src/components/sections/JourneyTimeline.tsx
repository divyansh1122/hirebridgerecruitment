"use client";

import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { journey } from "@/content/company";
import { cn } from "@/lib/utils";

/**
 * Interactive journey timeline. Horizontal year rail on large screens,
 * a vertical list on small screens.
 */
export function JourneyTimeline() {
  const [active, setActive] = useState(journey.length - 1);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const item = journey[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = journey.length - 1;
    let next = i;
    if (e.key === "ArrowRight") next = Math.min(last, i + 1);
    else if (e.key === "ArrowLeft") next = Math.max(0, i - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <>
      {/* Small screens */}
      <ol className="relative space-y-8 border-l border-white/15 pl-7 lg:hidden">
        {journey.map((j, i) => (
          <li key={j.year} className="relative">
            <span
              className={cn(
                "absolute top-1.5 -left-[33px] size-3 rounded-full ring-4 ring-navy",
                i === journey.length - 1 ? "bg-sky" : "bg-white/40",
              )}
            />
            <p className="text-[0.9rem] font-bold text-sky">{j.year}</p>
            <h3 className="mt-1 text-[1.15rem] font-bold text-white">{j.title}</h3>
            <p className="mt-1.5 text-white/70">{j.body}</p>
          </li>
        ))}
      </ol>

      {/* Large screens */}
      <div className="hidden lg:block">
        <div role="tablist" aria-label="Our journey by year" className="relative flex justify-between">
          <div aria-hidden="true" className="absolute top-[27px] right-0 left-0 h-px bg-white/15" />
          <div
            aria-hidden="true"
            className="absolute top-[27px] left-0 h-px bg-sky transition-[width] duration-500 ease-[var(--ease-out-soft)]"
            style={{ width: `${(active / (journey.length - 1)) * 100}%` }}
          />
          {journey.map((j, i) => {
            const selected = i === active;
            return (
              <button
                key={j.year}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`journey-tab-${j.year}`}
                aria-selected={selected}
                aria-controls="journey-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group relative flex flex-col items-center gap-3"
              >
                <span
                  className={cn(
                    "text-[0.95rem] font-bold transition-colors",
                    selected ? "text-white" : "text-white/45 group-hover:text-white/80",
                  )}
                >
                  {j.year}
                </span>
                <span
                  className={cn(
                    "relative size-3.5 rounded-full ring-4 ring-navy transition-all duration-300",
                    i <= active ? "bg-sky" : "bg-white/30",
                    selected && "scale-125",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div id="journey-panel" role="tabpanel" aria-labelledby={`journey-tab-${item.year}`} className="mt-12 min-h-[190px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-12 items-start gap-10"
            >
              <p className="col-span-4 text-[6rem] leading-[0.85] font-extrabold tracking-[-0.05em] text-white/10">{item.year}</p>
              <div className="col-span-8">
                <h3 className="text-[1.9rem] font-bold tracking-[-0.02em] text-white">{item.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[1.08rem] leading-relaxed text-white/70">{item.body}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
