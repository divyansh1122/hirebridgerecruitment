import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ScrollSpyNav } from "@/components/sections/ScrollSpyNav";
import { RoleStack } from "@/components/visuals/RoleStack";
import { solutions } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Recruitment Solutions",
  description:
    "Permanent recruitment, executive search, leadership hiring, technology hiring, sales hiring, corporate functions, volume hiring and contract staffing across India.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Solutions"
        path="/solutions"
        title="Recruitment solutions for every stage of growth."
        lead="Eight ways we help organisations hire: from specialist technology roles and senior leadership to large-scale hiring drives and flexible staffing."
        actions={
          <>
            <ButtonLink href="/employers#hiring-form" size="lg">
              Discuss Your Hiring Needs
            </ButtonLink>
            <ButtonLink href="#permanent-recruitment" size="lg" variant="secondary">
              Browse solutions
            </ButtonLink>
          </>
        }
      >
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Jump to a solution">
          {solutions.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[0.88rem] font-medium text-navy ring-1 ring-line transition-colors hover:ring-blue"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="bg-white">
        <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <ScrollSpyNav label="Solutions" items={solutions.map((s) => ({ id: s.id, label: s.title }))} />
          </aside>

          <div className="flex flex-col gap-24 lg:col-span-9 lg:gap-32">
            {solutions.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                <p className="text-[0.92rem] font-semibold text-blue">{s.title}</p>
                <h2 id={`${s.id}-title`} className="mt-3 text-h2 font-bold">
                  {s.headline}
                </h2>
                <p className="mt-5 max-w-[60ch] text-lead text-slate">{s.intro}</p>

                <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:items-start">
                  <div className={i % 2 === 1 ? "xl:order-2" : undefined}>
                    <p className="leading-relaxed text-ink">{s.description}</p>
                    <h3 className="mt-8 text-[1rem] font-bold">Key benefits</h3>
                    <ul className="mt-4 space-y-3">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-[0.98rem]">
                          <Check className="mt-1 size-4 shrink-0 text-blue" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-8 text-[1rem] font-bold">{s.rolesLabel}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.roles.map((r) => (
                        <li key={r} className="rounded-full bg-paper px-3 py-1.5 text-[0.88rem] text-navy ring-1 ring-line">
                          {r}
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href="/employers#hiring-form" className="mt-9">
                      Discuss Your Hiring Needs
                    </ButtonLink>
                  </div>
                  <div className={i % 2 === 1 ? "xl:order-1" : undefined}>
                    <RoleStack icon={s.icon} title={s.title} roles={s.roles} tone={i % 3 === 2 ? "blue" : "navy"} />
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <CtaBand
        title="Have a role in mind?"
        body="Share the requirement and we'll recommend the right approach, whether that's a focused search, an executive mandate or a structured hiring drive."
        actions={
          <>
            <ButtonLink href="/employers#hiring-form" size="lg" variant="light">
              Share Your Hiring Requirements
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
