import Image from "next/image";
import { clientLogos } from "@/content/site";

const segments = [
  { title: "Early-stage startups", body: "First hires and founding teams" },
  { title: "High-growth businesses", body: "Scaling teams quickly across functions" },
  { title: "Mid-sized companies", body: "Specialist and management hiring" },
  { title: "Large enterprises", body: "Leadership, niche and volume requirements" },
];

/**
 * Client credibility. Shows verified client logos from content/site.ts when
 * there are any; otherwise a text-led summary of the organisations we hire for.
 */
export function ClientsSection() {
  return (
    <section aria-labelledby="clients-heading" className="border-y border-line bg-white py-16 sm:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="clients-heading" className="text-[1.7rem] font-bold leading-tight tracking-[-0.02em] sm:text-[2rem]">
            Trusted by Teams Building India&rsquo;s Next Big Success Stories.
          </h2>
          <p className="mt-4 text-slate">Experience Across Leading Brands and High-Growth Businesses.</p>
        </div>
        <div className="lg:col-span-7">
          {clientLogos.length > 0 ? (
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line sm:grid-cols-3">
              {clientLogos.map((c) => (
                <li key={c.name} className="flex h-24 items-center justify-center bg-white px-6 sm:h-28">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={c.width}
                    height={c.height}
                    unoptimized
                    className={`${c.width / c.height < 2 ? "max-h-14" : "max-h-10 sm:max-h-11"} w-auto max-w-[140px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0`}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line sm:grid-cols-2">
              {segments.map((s) => (
                <li key={s.title} className="bg-paper p-5">
                  <p className="font-semibold text-navy">{s.title}</p>
                  <p className="mt-1 text-[0.9rem] text-slate">{s.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
