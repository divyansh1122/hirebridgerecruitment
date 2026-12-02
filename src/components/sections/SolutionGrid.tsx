import Link from "next/link";
import { solutions } from "@/content/solutions";

/** All eight solutions as a joined matrix rather than floating cards. */
export function SolutionGrid() {
  return (
    <ul className="grid overflow-hidden rounded-[var(--radius-panel)] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4 [&>li]:bg-white gap-px">
      {solutions.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.id} className="group relative flex flex-col p-7 transition-colors hover:bg-paper">
            <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-[1.12rem] font-bold leading-snug tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-slate">{s.short}</p>
            <Link
              href={`/solutions#${s.id}`}
              className="mt-6 text-[0.92rem] font-semibold text-blue after:absolute after:inset-0 group-hover:underline underline-offset-4"
            >
              Explore More<span className="sr-only"> about {s.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
