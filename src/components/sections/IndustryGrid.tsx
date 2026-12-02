import Link from "next/link";
import { industries } from "@/content/industries";

/** Compact industry index used on the homepage. */
export function IndustryGrid() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((ind) => {
        const Icon = ind.icon;
        return (
          <li key={ind.id}>
            <Link
              href={`/industries#${ind.id}`}
              className="group flex h-full items-start gap-4 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-card)] hover:ring-line-strong"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper text-navy ring-1 ring-line group-hover:text-blue">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy">{ind.name}</span>
                <span className="mt-1 block text-[0.86rem] leading-snug text-slate">
                  {ind.roles.slice(0, 3).join(", ")} and more
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
