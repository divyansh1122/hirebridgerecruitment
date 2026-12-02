import { ArrowRight, FileText, Search, Send, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Abstract interface concepts for HireBridge360 Intelligence products.
 * GUARDRAIL: these are illustrations of intended functionality, not screenshots
 * of a live product, and every frame says so. All data shown is fictional.
 */

function MockFrame({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-panel)] bg-white shadow-[var(--shadow-lift)] ring-1 ring-line",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line bg-paper/70 px-5 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <span className="truncate text-[0.78rem] font-semibold text-navy">{title}</span>
        <span className="rounded-full bg-planned-50 px-2 py-0.5 text-[0.7rem] font-semibold text-planned">
          Concept
        </span>
      </div>
      <div className="p-5 sm:p-6" aria-hidden="true">
        {children}
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-[0.78rem] text-slate">
        Illustrative concept, not a product screenshot. Data shown is fictional.
      </figcaption>
    </figure>
  );
}

const Chip = ({ children, on }: { children: ReactNode; on?: boolean }) => (
  <span
    className={cn(
      "rounded-full px-2 py-0.5 text-[0.72rem] font-medium",
      on ? "bg-blue-50 text-blue ring-1 ring-blue/20" : "bg-paper text-slate ring-1 ring-line",
    )}
  >
    {children}
  </span>
);

const Line = ({ w, dark }: { w: string; dark?: boolean }) => (
  <span className={cn("block h-2 rounded-full", dark ? "bg-navy/70" : "bg-line")} style={{ width: w }} />
);

export function SourcingMock() {
  const rows = [
    { i: "NV", role: "Senior Backend Engineer", skills: ["Go", "Payments", "Kafka"], hits: 3 },
    { i: "RG", role: "Backend Engineer", skills: ["Java", "Payments", "AWS"], hits: 2 },
    { i: "TS", role: "Software Engineer", skills: ["Go", "gRPC", "Redis"], hits: 1 },
  ];
  return (
    <MockFrame title="Talent search">
      <div className="flex items-center gap-3 rounded-[var(--radius-control)] bg-paper px-3.5 py-3 ring-1 ring-line">
        <Search className="size-4 text-slate" />
        <span className="text-[0.85rem] text-navy">Backend engineer with payments experience, Bengaluru</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Chip on>Go</Chip>
        <Chip on>Payments</Chip>
        <Chip>5–9 years</Chip>
        <Chip>Open to Bengaluru</Chip>
      </div>
      <ul className="mt-5 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.i} className="flex items-center gap-3 py-3">
            <span className="grid size-8 place-items-center rounded-full bg-paper text-[0.7rem] font-bold text-navy ring-1 ring-line">{r.i}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.85rem] font-semibold text-navy">{r.role}</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {r.skills.map((s) => (
                  <Chip key={s} on={["Go", "Payments"].includes(s)}>
                    {s}
                  </Chip>
                ))}
              </div>
            </div>
            <span className="hidden text-[0.72rem] font-medium text-slate sm:block">{r.hits === 3 ? "All criteria" : r.hits === 2 ? "Most criteria" : "Some criteria"}</span>
          </li>
        ))}
      </ul>
    </MockFrame>
  );
}

export function ResumeMock() {
  return (
    <MockFrame title="Resume intelligence">
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1.3fr]">
        <div className="rounded-[12px] bg-paper p-4 ring-1 ring-line">
          <FileText className="size-5 text-slate" />
          <div className="mt-3 space-y-2">
            <Line w="70%" dark />
            <Line w="90%" />
            <Line w="80%" />
            <Line w="55%" dark />
            <Line w="92%" />
            <Line w="74%" />
            <Line w="60%" dark />
            <Line w="85%" />
          </div>
        </div>
        <ArrowRight className="mx-auto size-5 rotate-90 text-blue sm:rotate-0" />
        <dl className="space-y-3 rounded-[12px] p-1 text-[0.8rem]">
          {[
            ["Current role", "Product Manager, B2B SaaS"],
            ["Experience", "8 years, 3 companies"],
            ["Progression", "Analyst to Senior PM"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b border-line pb-2">
              <dt className="text-slate">{k}</dt>
              <dd className="text-right font-semibold text-navy">{v}</dd>
            </div>
          ))}
          <div>
            <dt className="text-slate">Skills found</dt>
            <dd className="mt-1.5 flex flex-wrap gap-1">
              {["Roadmapping", "Pricing", "SQL", "Discovery"].map((s) => (
                <Chip key={s} on>
                  {s}
                </Chip>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </MockFrame>
  );
}

export function ScreeningMock() {
  const qs = [
    ["Notice period", "60 days, can negotiate"],
    ["Open to relocate", "Yes, to Pune or Bengaluru"],
    ["Team size managed", "Led a team of 6"],
  ];
  return (
    <MockFrame title="Screening assistant">
      <ul className="space-y-2.5">
        {qs.map(([q, a]) => (
          <li key={q} className="rounded-[12px] bg-paper px-4 py-3 ring-1 ring-line">
            <p className="text-[0.75rem] font-medium text-slate">{q}</p>
            <p className="mt-0.5 text-[0.85rem] font-semibold text-navy">{a}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-[12px] bg-navy p-4 text-white">
        <p className="flex items-center gap-2 text-[0.75rem] font-semibold text-sky">
          <Sparkles className="size-3.5" /> Summary for recruiter
        </p>
        <div className="mt-3 space-y-2">
          <span className="block h-2 w-[92%] rounded-full bg-white/25" />
          <span className="block h-2 w-[78%] rounded-full bg-white/25" />
          <span className="block h-2 w-[60%] rounded-full bg-white/25" />
        </div>
        <p className="mt-3 text-[0.72rem] text-white/60">Ready for recruiter assessment</p>
      </div>
    </MockFrame>
  );
}

export function DashboardMock() {
  const funnel = [
    ["Sourced", 100],
    ["Screened", 64],
    ["Shortlisted", 34],
    ["Interviewing", 18],
    ["Offer", 7],
  ] as const;
  return (
    <MockFrame title="Recruitment dashboard">
      <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-[0.78rem] font-semibold text-navy">Pipeline by stage</p>
          <ul className="mt-3 space-y-2.5">
            {funnel.map(([k, v]) => (
              <li key={k} className="grid grid-cols-[84px_1fr] items-center gap-3">
                <span className="text-[0.75rem] text-slate">{k}</span>
                <span className="h-5 rounded-[6px] bg-gradient-to-r from-blue to-sky" style={{ width: `${v}%` }} />
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <div className="rounded-[12px] bg-paper p-3.5 ring-1 ring-line">
            <p className="text-[0.75rem] text-slate">Time to hire trend</p>
            <svg viewBox="0 0 120 40" className="mt-2 h-10 w-full">
              <polyline points="0,12 20,16 40,14 60,22 80,24 100,30 120,31" fill="none" stroke="#4263EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex items-center gap-3 rounded-[12px] bg-paper p-3.5 ring-1 ring-line">
            <svg viewBox="0 0 36 36" className="size-12 -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#E4E8F0" strokeWidth="6" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#4263EB" strokeWidth="6" strokeDasharray="44 88" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#65B8FF" strokeWidth="6" strokeDasharray="26 88" strokeDashoffset="-44" />
            </svg>
            <p className="text-[0.75rem] leading-snug text-slate">Source mix across open roles</p>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

export function CopilotMock() {
  return (
    <MockFrame title="Recruitment copilot">
      <div className="space-y-3">
        <div className="ml-auto max-w-[85%] rounded-[14px] rounded-br-[4px] bg-blue px-4 py-3 text-[0.82rem] text-white">
          Draft a job description for a Product Manager in a B2B SaaS team.
        </div>
        <div className="max-w-[92%] rounded-[14px] rounded-bl-[4px] bg-paper px-4 py-3.5 ring-1 ring-line">
          <p className="flex items-center gap-2 text-[0.75rem] font-semibold text-blue">
            <Sparkles className="size-3.5" /> Draft ready for your review
          </p>
          <p className="mt-2.5 text-[0.8rem] font-semibold text-navy">About the role</p>
          <div className="mt-1.5 space-y-1.5">
            <Line w="95%" />
            <Line w="82%" />
          </div>
          <p className="mt-3 text-[0.8rem] font-semibold text-navy">What you will do</p>
          <div className="mt-1.5 space-y-1.5">
            <Line w="88%" />
            <Line w="70%" />
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-[var(--radius-control)] bg-white px-3.5 py-2.5 ring-1 ring-line">
          <span className="flex-1 text-[0.8rem] text-slate">Ask the copilot</span>
          <Send className="size-4 text-blue" />
        </div>
      </div>
    </MockFrame>
  );
}

export const productMocks: Record<string, () => ReactNode> = {
  "talent-sourcing": SourcingMock,
  "resume-intelligence": ResumeMock,
  "screening-assistant": ScreeningMock,
  "intelligence-dashboard": DashboardMock,
  "recruitment-copilot": CopilotMock,
};
