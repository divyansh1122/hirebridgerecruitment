import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { ProcessExplorer } from "@/components/sections/ProcessExplorer";
import { SolutionGrid } from "@/components/sections/SolutionGrid";
import { HeroBridge } from "@/components/visuals/HeroBridge";
import { credibility, whyPoints } from "@/content/company";
import { products, statusMeta } from "@/content/products";
import { EXPERIENCE_YEARS } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HireBridge360 | Technology Recruitment & Executive Search",
  absoluteTitle: true,
  description: `HireBridge360 combines ${EXPERIENCE_YEARS} years of recruitment expertise with AI-powered talent intelligence to help businesses hire exceptional technology, management and leadership talent across India.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_75%_40%,black,transparent)]"
        />
        <div className="container-page relative grid items-center gap-16 pt-10 pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-32">
          <div className="lg:col-span-6">
            <h1 className="anim-rise text-display font-extrabold">
              Great People Build Great Businesses. We Help You Find Them.
            </h1>
            <p className="anim-rise mt-7 max-w-[54ch] text-lead text-slate" style={{ animationDelay: "0.08s" }}>
              Combining {EXPERIENCE_YEARS} years of recruitment expertise with AI-powered talent intelligence to
              help ambitious businesses attract, assess and hire exceptional talent.
            </p>
            <div className="anim-rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.16s" }}>
              <ButtonLink href="/employers#hiring-form" size="lg">
                Hire Talent
              </ButtonLink>
              <ButtonLink href="/solutions" size="lg" variant="secondary">
                Explore Our Solutions
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <HeroBridge />
          </div>
        </div>
      </section>

      {/* 2. Credibility strip */}
      <section aria-label="At a glance" className="bg-navy">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
          {credibility.map((c, i) => (
            <li
              key={c.label}
              className={[
                "py-8 sm:py-10",
                i % 2 === 1 ? "pl-6 sm:pl-10" : "",
                i > 0 ? "lg:border-l lg:border-white/10 lg:pl-10" : "",
                i % 2 === 1 ? "border-l border-white/10" : "",
                i >= 2 ? "border-t border-white/10 lg:border-t-0" : "",
              ].join(" ")}
            >
              <p className="text-[1.35rem] font-bold tracking-[-0.02em] text-white sm:text-[1.6rem]">{c.label}</p>
              <p className="mt-1 text-[0.92rem] text-white/60">{c.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Client experience */}
      <ClientsSection />

      {/* 4. Solutions */}
      <Section labelledBy="solutions-heading">
        <SectionHeader
          id="solutions-heading"
          title="Talent Solutions for Every Critical Hire."
          intro="From a single specialist to a leadership team or a multi-city hiring drive, each engagement is run by recruiters who understand the role."
          aside={
            <ButtonLink href="/solutions" variant="secondary">
              View all solutions
            </ButtonLink>
          }
        />
        <SolutionGrid />
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-white px-7 py-6 ring-1 ring-line sm:flex-row sm:items-center">
          <p className="text-[1.05rem] text-navy">
            <span className="font-semibold">Not sure which fits your requirement?</span>{" "}
            <span className="text-slate">Tell us about the role and we&rsquo;ll suggest the right approach.</span>
          </p>
          <ButtonLink href="/employers#hiring-form">Discuss Your Hiring Needs</ButtonLink>
        </div>
      </Section>

      {/* 5. How we work */}
      <Section tone="white" labelledBy="process-heading">
        <SectionHeader
          id="process-heading"
          title="A Smarter Approach to Finding the Right Talent."
          intro="Six stages, each with a clear output. Technology speeds up discovery and screening; experienced recruiters make the judgement calls."
        />
        <ProcessExplorer />
      </Section>

      {/* 6. HireBridge360 Intelligence */}
      <Section tone="navy" labelledBy="intelligence-heading" className="overflow-hidden">
        <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative">
          <SectionHeader
            id="intelligence-heading"
            onDark
            title="Recruitment Meets Intelligent Technology."
            intro="Introducing HireBridge360 Intelligence: our vision for a smarter, more connected recruitment ecosystem."
            aside={
              <ButtonLink href="/products" variant="light">
                Explore HireBridge360 Intelligence
              </ButtonLink>
            }
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {products.map((p, i) => {
              const Icon = p.icon;
              return (
                <li
                  key={p.id}
                  className="relative flex flex-col rounded-[var(--radius-card)] bg-white/[0.04] p-6 ring-1 ring-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-blue/20 text-sky">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-[0.8rem] font-medium text-white/40">
                      {i + 1}. {p.stage}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.05rem] font-bold text-white">{p.name}</h3>
                  <p className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-white/60">{p.summary}</p>
                  <StatusBadge status={p.status} className="mt-5 self-start" />
                </li>
              );
            })}
          </ol>
          <p className="mt-8 max-w-3xl text-[0.88rem] text-white/50">
            Status labels show where each product stands today. {statusMeta["in-development"].label}:{" "}
            {statusMeta["in-development"].description.toLowerCase()} {statusMeta["coming-soon"].label}:{" "}
            {statusMeta["coming-soon"].description.toLowerCase()}
          </p>
        </div>
      </Section>

      {/* 7. Industries */}
      <Section labelledBy="industries-heading">
        <SectionHeader
          id="industries-heading"
          title="Deep Recruitment Understanding Across Industries."
          intro="Hiring well means knowing how each industry works: its roles, its talent pools and what good looks like."
          aside={
            <ButtonLink href="/industries" variant="secondary">
              Explore Industries
            </ButtonLink>
          }
        />
        <IndustryGrid />
      </Section>

      {/* 8. Why HireBridge360 */}
      <Section tone="white" labelledBy="why-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="why-heading" className="text-h2 font-bold">
              More Than Recruitment. A Strategic Hiring Partner.
            </h2>
            <p className="mt-5 text-lead text-slate">
              We work as an extension of your team: learning how you hire, being honest about the market and
              staying with each search until the right person has joined.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block font-semibold text-blue underline-offset-4 hover:underline"
            >
              Learn about our story
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-7">
            {whyPoints.map((w) => {
              const Icon = w.icon;
              return (
                <li key={w.title} className="flex items-start gap-4 border-t border-line pt-6">
                  <Icon className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden="true" />
                  <span className="font-semibold text-navy">{w.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 9. Final CTA */}
      <CtaBand
        title="Your Next Great Hire Starts Here."
        body="Whether you're building a technology team, expanding operations or hiring senior leadership, HireBridge360 can help you find the right talent."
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
