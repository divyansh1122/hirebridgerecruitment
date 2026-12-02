import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries We Recruit For",
  description:
    "Recruitment across technology and SaaS, consumer internet, e-commerce and D2C, BFSI and fintech, manufacturing, retail, telecom, logistics and hospitality in India.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        path="/industries"
        title="Recruitment shaped by how your industry works."
        lead="Every industry has its own roles, talent pools and hiring rhythms. Our recruiters bring that context to each search, so shortlists reflect the realities of your sector."
        actions={
          <ButtonLink href="/employers#hiring-form" size="lg">
            Discuss Your Industry Hiring Needs
          </ButtonLink>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Jump to an industry">
          {industries.map((ind) => (
            <li key={ind.id}>
              <a
                href={`#${ind.id}`}
                className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[0.88rem] font-medium text-navy ring-1 ring-line transition-colors hover:ring-blue"
              >
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <ol className="divide-y divide-line border-y border-line">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <li key={ind.id}>
                  <section
                    id={ind.id}
                    aria-labelledby={`${ind.id}-title`}
                    className="grid scroll-mt-28 gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-14"
                  >
                    <div className="flex items-start gap-5 lg:col-span-4">
                      <span
                        aria-hidden="true"
                        className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-navy text-sky"
                      >
                        <span className="bg-grid-dark absolute inset-0 opacity-80" />
                        <svg viewBox="0 0 64 64" className="absolute inset-0 size-full">
                          <path d={`M-4 ${60 - (i % 3) * 6}C16 ${20 + (i % 4) * 4} 48 ${20 + (i % 4) * 4} 68 ${60 - (i % 3) * 6}`} fill="none" stroke="#4263EB" strokeWidth="1.5" />
                        </svg>
                        <Icon className="relative size-7" />
                      </span>
                      <div>
                        <p className="text-[0.85rem] font-semibold text-slate">{String(i + 1).padStart(2, "0")}</p>
                        <h2 id={`${ind.id}-title`} className="mt-1 text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">
                          {ind.name}
                        </h2>
                      </div>
                    </div>
                    <p className="leading-relaxed text-slate lg:col-span-4">{ind.summary}</p>
                    <div className="lg:col-span-4">
                      <h3 className="text-[0.9rem] font-semibold text-navy">Roles we recruit for</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {ind.roles.map((r) => (
                          <li key={r} className="rounded-full bg-paper px-3 py-1.5 text-[0.86rem] text-navy ring-1 ring-line">
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <CtaBand
        title="Hiring in your industry?"
        body="Tell us about your sector, the roles and the locations. We'll share how we'd approach the search and what the talent market looks like."
        actions={
          <>
            <ButtonLink href="/employers#hiring-form" size="lg" variant="light">
              Discuss Your Industry Hiring Needs
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline-light">
              Talk to Our Team
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
