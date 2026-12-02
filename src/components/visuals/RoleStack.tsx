import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A role map for a service or industry: the area at the centre, the roles it
 * covers branching off it. Decorative; the same roles are listed in text.
 */
export function RoleStack({
  icon: Icon,
  title,
  roles,
  tone = "navy",
}: {
  icon: LucideIcon;
  title: string;
  roles: string[];
  tone?: "navy" | "blue";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-panel)] p-7 sm:p-9",
        tone === "navy" ? "bg-navy" : "bg-blue",
      )}
    >
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]" />
      <div className="relative flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-white text-blue shadow-[var(--shadow-glow)]">
          <Icon className="size-6" />
        </span>
        <span className="text-[1.05rem] font-bold text-white">{title}</span>
      </div>
      <ul className="relative mt-7 ml-7 space-y-2.5 border-l border-white/20 pl-6">
        {roles.slice(0, 6).map((r, i) => (
          <li key={r} className="relative">
            <span className="absolute top-1/2 -left-6 h-px w-5 bg-white/25" />
            <span
              className={cn(
                "inline-flex rounded-[10px] px-3.5 py-2 text-[0.88rem] font-medium",
                i === 0 ? "bg-white text-navy" : "bg-white/10 text-white ring-1 ring-inset ring-white/15",
              )}
            >
              {r}
            </span>
          </li>
        ))}
        {roles.length > 6 ? (
          <li className="text-[0.85rem] text-white/60">and {roles.length - 6} more</li>
        ) : null}
      </ul>
    </div>
  );
}
