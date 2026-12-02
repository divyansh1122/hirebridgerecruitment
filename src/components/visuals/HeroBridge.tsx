import { Sparkles, UserRoundCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Homepage hero visual: a role brief on the left, bridged by AI matching to
 * candidate profiles on the right, with a recruiter's review closing the loop.
 * Illustrative only. All names and details are fictional.
 */

const candidates = [
  {
    initials: "AR",
    role: "Backend Engineer",
    years: "7 yrs",
    skills: ["Go", "Kafka", "Payments"],
    fit: 0.92,
    label: "Strong fit",
    tone: "bg-blue",
  },
  {
    initials: "SK",
    role: "Platform Engineer",
    years: "8 yrs",
    skills: ["Java", "AWS", "Microservices"],
    fit: 0.86,
    label: "Strong fit",
    tone: "bg-blue",
  },
  {
    initials: "MP",
    role: "Software Engineer II",
    years: "6 yrs",
    skills: ["Node.js", "PostgreSQL"],
    fit: 0.68,
    label: "Worth a call",
    tone: "bg-sky",
  },
];

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export function HeroBridge({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Illustration: a hiring brief connected through AI matching to three candidate profiles, reviewed by a recruiter."
      className={cn("relative mx-auto w-full max-w-[600px]", className)}
    >
      {/* soft halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(101_184_255/0.28),transparent)] blur-2xl"
      />

      <div className="relative grid grid-cols-1 gap-4 rounded-[var(--radius-panel)] bg-white/80 p-4 shadow-[var(--shadow-lift)] ring-1 ring-line backdrop-blur sm:grid-cols-[minmax(0,0.9fr)_72px_minmax(0,1.15fr)] sm:gap-0 sm:p-5">
        {/* Role brief */}
        <div
          className="anim-rise self-center rounded-[var(--radius-card)] bg-navy p-4 text-white sm:p-5"
          style={delay(0.1)}
        >
          <p className="text-[0.75rem] font-medium text-sky">Hiring brief</p>
          <p className="mt-2 text-[1.05rem] font-bold leading-snug">Senior Backend Engineer</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Bengaluru", "6–9 years", "Fintech"].map((c) => (
              <span key={c} className="rounded-full bg-white/10 px-2 py-0.5 text-[0.72rem] text-white/85">
                {c}
              </span>
            ))}
          </div>
          <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
            {["Distributed systems", "Payments domain", "Team mentoring"].map((r) => (
              <p key={r} className="flex items-center gap-2 text-[0.76rem] text-white/70">
                <span className="size-1 rounded-full bg-sky" />
                {r}
              </p>
            ))}
          </div>
        </div>

        {/* Bridge */}
        <div className="relative hidden sm:block" aria-hidden="true">
          <svg viewBox="0 0 72 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {[50, 150, 250].map((y, i) => (
              <g key={y}>
                <path
                  d={`M0 150 C 40 150, 32 ${y}, 72 ${y}`}
                  fill="none"
                  stroke="#DFE6FD"
                  strokeWidth="6"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={`M0 150 C 40 150, 32 ${y}, 72 ${y}`}
                  pathLength={1}
                  fill="none"
                  stroke={i === 2 ? "#65B8FF" : "#4263EB"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="anim-draw"
                  style={delay(0.55 + i * 0.12)}
                />
              </g>
            ))}
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="anim-ping absolute inset-0 rounded-full bg-blue/40" style={delay(1.6)} />
            <span className="anim-rise relative grid size-9 place-items-center rounded-full bg-blue text-white shadow-[var(--shadow-glow)]" style={delay(0.45)}>
              <Sparkles className="size-4" />
            </span>
          </div>
        </div>

        {/* Mobile connector */}
        <div className="flex items-center justify-center gap-2 sm:hidden" aria-hidden="true">
          <span className="h-px flex-1 bg-line-strong" />
          <span className="flex items-center gap-1.5 rounded-full bg-blue px-3 py-1 text-[0.75rem] font-semibold text-white">
            <Sparkles className="size-3.5" /> AI matching
          </span>
          <span className="h-px flex-1 bg-line-strong" />
        </div>

        {/* Candidates */}
        <ul className="flex flex-col gap-3">
          {candidates.map((c, i) => (
            <li
              key={c.initials}
              className="anim-rise rounded-[var(--radius-card)] bg-white p-3.5 ring-1 ring-line"
              style={delay(0.9 + i * 0.15)}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-[0.75rem] font-bold text-navy ring-1 ring-line">
                  {c.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.88rem] font-semibold text-navy">{c.role}</p>
                  <p className="truncate text-[0.74rem] text-slate">
                    {c.years} <span className="text-line-strong">/</span> {c.skills.join(", ")}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-paper">
                  <span
                    className={cn("anim-fill absolute inset-y-0 left-0 rounded-full", c.tone)}
                    style={{ width: `${c.fit * 100}%`, ...delay(1.2 + i * 0.15) }}
                  />
                </span>
                <span className="text-[0.72rem] font-semibold text-navy">{c.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Human review */}
      <div
        className="anim-rise absolute -bottom-7 left-4 flex max-w-[270px] items-start gap-3 rounded-[var(--radius-card)] bg-white p-3.5 shadow-[var(--shadow-lift)] ring-1 ring-line sm:-left-6"
        style={delay(1.9)}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-available-50 text-available">
          <UserRoundCheck className="size-4" />
        </span>
        <div>
          <p className="text-[0.8rem] font-semibold text-navy">Recruiter review complete</p>
          <p className="mt-0.5 text-[0.74rem] leading-snug text-slate">2 profiles shortlisted with interview notes</p>
        </div>
      </div>
    </div>
  );
}
