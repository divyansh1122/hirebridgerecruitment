import { BrainCircuit, Compass, UserRoundCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { PageHero } from "@/components/sections/PageHero";
import { values } from "@/content/company";
import { EXPERIENCE_YEARS } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: `The story behind HireBridge360: ${EXPERIENCE_YEARS} years of recruitment experience across industries, now combined with intelligent technology to make hiring faster and smarter.`,
  path: "/about",
});

const pillars = [
  {
    title: "Experience",
    icon: Compass,
    body: "Years of hiring across startups, growing businesses and enterprises have taught us how roles really work, where good candidates come from and what makes a hire succeed.",
  },
  {
    title: "Technology",
    icon: BrainCircuit,
    body: "Intelligent sourcing and screening workflows take on the repetitive work, so the search reaches further and moves faster without cutting corners.",
  },
  {
    title: "Human judgement",
    icon: UserRoundCheck,
    body: "Recruiters assess every candidate, have the real conversations and give honest advice. Technology informs those decisions; it doesn't make them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        path="/about"
        title="Built on Recruitment Experience. Driven by Intelligent Technology."
        lead="HireBridge360 brings together years of recruitment expertise, deep industry understanding and a technology-first approach to talent acquisition."
      />

      {/* Our story */}
      <Section tone="white" labelledBy="story-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="story-heading" className="text-h2 font-bold lg:sticky lg:top-28">
              Our story
            </h2>
          </div>
          <div className="prose-hb text-[1.12rem] lg:col-span-8">
            <p className="text-[1.3rem] leading-relaxed font-medium text-navy">
              HireBridge360&rsquo;s journey began in 2010 with a focus on recruitment and talent acquisition.
            </p>
            <p>
              Over the years, the team developed experience working with startups, high-growth businesses and
              established enterprises, supporting hiring across technology, product, sales, marketing,
              leadership and corporate functions.
            </p>
            <p>
              As recruitment evolved, so did the approach. Digital sourcing, data-driven hiring and emerging AI
              technologies opened new opportunities to make talent acquisition more efficient and intelligent.
            </p>
            <p>
              In 2024 and 2025, the focus increasingly shifted towards building a technology-enabled recruitment
              ecosystem combining human expertise with intelligent workflows.
            </p>
            <p>
              In 2026, the business formally incorporated as a Private Limited Company, marking an important step
              towards building a structured recruitment and talent technology organisation under the
              HireBridge360 brand.
            </p>
          </div>
        </div>
      </Section>

      {/* Journey */}
      <Section tone="navy" labelledBy="journey-heading">
        <SectionHeader
          id="journey-heading"
          onDark
          title="The journey so far"
          intro="Milestones in the team's recruitment journey. HireBridge360 was formally incorporated in 2026; the years before reflect the experience that shaped it."
        />
        <JourneyTimeline />
      </Section>

      {/* Mission and vision */}
      <Section labelledBy="mission-heading">
        <h2 id="mission-heading" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[var(--radius-panel)] bg-white p-9 ring-1 ring-line sm:p-12">
            <h3 className="text-[1rem] font-semibold text-blue">Our mission</h3>
            <p className="mt-5 text-[1.6rem] leading-snug font-bold tracking-[-0.02em] text-navy sm:text-[1.9rem]">
              To make hiring faster, smarter and more effective by connecting businesses with exceptional talent.
            </p>
          </article>
          <article className="rounded-[var(--radius-panel)] bg-blue p-9 text-white sm:p-12">
            <h3 className="text-[1rem] font-semibold text-white/75">Our vision</h3>
            <p className="mt-5 text-[1.6rem] leading-snug font-bold tracking-[-0.02em] text-white sm:text-[1.9rem]">
              To become a trusted talent solutions and recruitment technology partner for businesses building
              the future.
            </p>
          </article>
        </div>
      </Section>

      {/* Values */}
      <Section tone="white" labelledBy="values-heading">
        <SectionHeader
          id="values-heading"
          title="What we stand for"
          intro="Five values that guide how we work with clients and candidates."
        />
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <li key={v.title} className="border-t-2 border-navy pt-6">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <h3 className="mt-5 text-[1.1rem] font-bold">{v.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{v.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Why HireBridge360 */}
      <Section labelledBy="about-why-heading">
        <SectionHeader
          id="about-why-heading"
          title="Why HireBridge360?"
          intro="Good hiring needs three things working together. We've built our approach around all three."
          aside={<ButtonLink href="/contact">Let&rsquo;s Work Together</ButtonLink>}
        />
        <ol className="grid gap-5 lg:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="relative rounded-[var(--radius-card)] bg-white p-8 ring-1 ring-line">
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-blue" aria-hidden="true" />
                  {i < pillars.length - 1 ? (
                    <span className="text-[0.85rem] font-medium text-slate">+</span>
                  ) : (
                    <span className="text-[0.85rem] font-medium text-slate">= a better hire</span>
                  )}
                </div>
                <h3 className="mt-6 text-h3 font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{p.body}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <CtaBand
        title="Let's Work Together."
        body="Tell us what you're hiring for. We'll talk through the role, the market and how we'd approach the search."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" variant="light">
              Let&rsquo;s Work Together
            </ButtonLink>
            <ButtonLink href="/solutions" size="lg" variant="outline-light">
              Explore Our Solutions
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
