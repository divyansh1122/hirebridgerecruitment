"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { StatusBadge } from "@/components/ui/Badge";
import type { ProductStatus } from "@/content/products";
import { cn } from "@/lib/utils";

export type EcosystemNode = {
  id: string;
  name: string;
  stage: string;
  status: ProductStatus;
  summary: string;
  features: string[];
  icon: ReactNode;
};

// Pentagon positions (percent of the square diagram), starting at the top and moving clockwise
const positions = [
  { x: 50, y: 12 },
  { x: 86.1, y: 38.3 },
  { x: 72.3, y: 80.7 },
  { x: 27.7, y: 80.7 },
  { x: 13.9, y: 38.3 },
];

/**
 * HireBridge360 Intelligence as one system: five products around a shared core,
 * linked in the order they appear across the hiring lifecycle.
 */
export function EcosystemDiagram({ nodes }: { nodes: EcosystemNode[] }) {
  const [active, setActive] = useState(0);
  const current = nodes[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-7">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="core-glow">
              <stop offset="0%" stopColor="#4263EB" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#4263EB" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="22" fill="url(#core-glow)" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="0.4" />
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="#65B8FF"
            strokeOpacity="0.55"
            strokeWidth="0.45"
            strokeDasharray="1.2 2.8"
            className="anim-dash"
          />
          {positions.map((p, i) => (
            <line
              key={i}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              stroke={i === active ? "#65B8FF" : "rgb(255 255 255 / 0.12)"}
              strokeWidth={i === active ? 0.6 : 0.35}
              style={{ transition: "stroke 300ms" }}
            />
          ))}
        </svg>

        {/* Core */}
        <div className="absolute top-1/2 left-1/2 grid size-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-navy-800 text-center ring-1 ring-white/15">
          <div className="px-2">
            <p className="text-[clamp(0.62rem,1.6vw,0.8rem)] font-medium text-sky">HireBridge360</p>
            <p className="text-[clamp(0.75rem,2vw,1rem)] font-bold leading-tight text-white">Intelligence</p>
          </div>
        </div>

        {nodes.map((n, i) => {
          const p = positions[i];
          const selected = i === active;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={selected}
              aria-label={`${n.name}, ${n.stage} stage`}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-2xl transition-all duration-300 sm:size-14",
                  selected
                    ? "scale-110 bg-blue text-white shadow-[var(--shadow-glow)]"
                    : "bg-navy-800 text-sky ring-1 ring-white/15 group-hover:ring-white/40",
                  n.status === "coming-soon" && !selected && "outline-1 outline-dashed outline-white/30 ring-0",
                )}
              >
                {n.icon}
              </span>
              <span
                className={cn(
                  "hidden max-w-[130px] rounded-md bg-navy px-1.5 py-0.5 text-center text-[0.78rem] leading-tight font-semibold sm:block",
                  selected ? "text-white" : "text-white/60",
                )}
              >
                {n.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[var(--radius-panel)] bg-white/[0.04] p-7 ring-1 ring-white/10 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[0.85rem] font-medium text-sky">Stage {active + 1} of 5: {current.stage}</span>
              <StatusBadge status={current.status} />
            </div>
            <h3 className="mt-4 text-[1.6rem] font-bold tracking-[-0.02em] text-white">{current.name}</h3>
            <p className="mt-3 leading-relaxed text-white/70">{current.summary}</p>
            <ul className="mt-6 grid gap-2.5">
              {current.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[0.95rem] text-white/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <a href={`#${current.id}`} className="mt-7 inline-block text-[0.95rem] font-semibold text-sky underline-offset-4 hover:underline">
              Read more about {current.name}
            </a>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex gap-2 sm:hidden">
          {nodes.map((n, i) => (
            <span key={n.id} className={cn("h-1 flex-1 rounded-full", i === active ? "bg-sky" : "bg-white/15")} />
          ))}
        </div>
      </div>
    </div>
  );
}
