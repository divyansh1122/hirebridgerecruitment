"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { processSteps } from "@/content/company";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/**
 * The six-stage recruitment process. Interactive tabs on large screens,
 * a plain ordered list on small screens.
 */
export function ProcessExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = processSteps[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = processSteps.length - 1;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      {/* Small screens */}
      <ol className="relative flex flex-col gap-8 border-l border-line pl-8 lg:hidden">
        {processSteps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="absolute top-0 -left-[49px] grid size-8 place-items-center rounded-full bg-navy text-[0.75rem] font-bold text-white ring-4 ring-paper">
              {pad(i)}
            </span>
            <h3 className="text-h3 font-bold">{s.title}</h3>
            <p className="mt-2 text-slate">{s.body}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-[0.88rem] font-medium text-navy">
              <Check className="size-4 text-blue" aria-hidden="true" />
              {s.output}
            </p>
          </li>
        ))}
      </ol>

      {/* Large screens */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-12">
        <div role="tablist" aria-orientation="vertical" aria-label="Recruitment process" className="flex flex-col lg:col-span-5">
          {processSteps.map((s, i) => {
            const selected = i === active;
            const done = i < active;
            return (
              <button
                key={s.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`process-tab-${i}`}
                aria-selected={selected}
                aria-controls="process-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "group relative flex items-center gap-5 rounded-[var(--radius-card)] px-5 py-4 text-left transition-colors",
                  selected ? "bg-white shadow-[var(--shadow-card)] ring-1 ring-line" : "hover:bg-white/60",
                )}
              >
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full text-[0.85rem] font-bold transition-colors",
                    selected && "bg-blue text-white",
                    done && "bg-blue-100 text-blue",
                    !selected && !done && "bg-white text-slate ring-1 ring-line",
                  )}
                >
                  {done ? <Check className="size-4" aria-hidden="true" /> : pad(i)}
                </span>
                <span className={cn("text-[1.05rem] font-semibold", selected ? "text-navy" : "text-slate group-hover:text-navy")}>
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${active}`}
          className="relative overflow-hidden rounded-[var(--radius-panel)] bg-navy p-10 text-white/75 lg:col-span-7"
        >
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="text-[4.5rem] leading-none font-extrabold tracking-[-0.04em] text-white/10">{pad(active)}</p>
              <h3 className="mt-4 text-[1.9rem] font-bold tracking-[-0.02em] text-white">{step.title}</h3>
              <p className="mt-4 max-w-[46ch] text-[1.08rem] leading-relaxed">{step.body}</p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-[var(--radius-control)] bg-white/8 px-4 py-3 ring-1 ring-inset ring-white/10">
                <Check className="size-4 text-sky" aria-hidden="true" />
                <span className="text-[0.95rem] text-white">
                  <span className="text-white/55">You get: </span>
                  {step.output}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress rail */}
          <div className="relative mt-12 flex items-center gap-2" aria-hidden="true">
            {processSteps.map((s, i) => (
              <span
                key={s.title}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-500",
                  i <= active ? "bg-sky" : "bg-white/12",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
