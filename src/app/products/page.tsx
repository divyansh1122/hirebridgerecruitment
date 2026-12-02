import { Check, Eye, Lock, Sparkles, UserRoundCheck, Wrench } from "lucide-react";
import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { EcosystemDiagram } from "@/components/visuals/EcosystemDiagram";
import { SourcingMock, productMocks } from "@/components/visuals/ProductMocks";
import { type ProductStatus, products, statusMeta } from "@/content/products";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "HireBridge360 Intelligence: AI Recruitment Products",
  description:
    "HireBridge360 Intelligence is an evolving ecosystem of AI recruitment tools for talent sourcing, resume intelligence, screening, hiring analytics and recruiter productivity.",
  path: "/products",
});

const statusOrder: ProductStatus[] = ["available", "in-development", "coming-soon"];

const principles = [
  {
    title: "Human-led by design",
    body: "AI prepares and organises; recruiters assess candidates and make recommendations. No candidate is rejected by an algorithm alone.",
    icon: UserRoundCheck,
  },
  {
    title: "Honest about status",
    body: "Every product carries a clear label. We only call something available when it is genuinely in use.",
    icon: Eye,
  },
  {
    title: "Privacy-conscious",
    body: "Candidate data is handled with care and used only for recruitment purposes, in line with our privacy commitments.",
    icon: Lock,
  },
  {
    title: "Built inside real recruitment work",
    body: "Each capability is shaped by the problems our recruiters face every day, then tested on live searches.",
    icon: Wrench,
  },
];

const workflow = [
  { stage: "Brief", tool: "Recruiter and hiring manager", human: true },
  { stage: "Discover", tool: "AI Talent Sourcing" },
  { stage: "Evaluate", tool: "AI Resume Intelligence" },
  { stage: "Screen", tool: "AI Screening Assistant" },
  { stage: "Assess", tool: "Recruiter assessment", human: true },
  { stage: "Track", tool: "Recruitment Intelligence Dashboard" },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="AI Products"
        path="/products"
        title={
          <>
            <span className="mb-3 block text-[1.05rem] font-semibold tracking-normal text-blue">
              HireBridge360 Intelligence
            </span>
            Making Recruitment Smarter Through AI.
          </>
        }
        lead="An evolving ecosystem of intelligent recruitment technologies designed to simplify talent discovery, candidate evaluation and hiring decisions."
        actions={
          <>
            <ButtonLink href="#roadmap" size="lg">
              Explore Our Technology Vision
            </ButtonLink>
            <ButtonLink href="#ecosystem" size="lg" variant="secondary">
              See the ecosystem
            </ButtonLink>
          </>
        }
        visual={<SourcingMock />}
      />

      {/* Status legend */}
      <section aria-label="Product status labels" className="border-y border-line bg-white">
        <ul className="container-page grid gap-6 py-8 md:grid-cols-3">
          {statusOrder.map((s) => (
            <li key={s} className="flex items-start gap-4">
              <StatusBadge status={s} className="mt-0.5 shrink-0" />
              <p className="text-[0.92rem] text-slate">{statusMeta[s].description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Ecosystem */}
      <Section id="ecosystem" tone="navy" labelledBy="ecosystem-heading" className="scroll-mt-20 overflow-hidden">
        <SectionHeader
          id="ecosystem-heading"
          onDark
          title="Five products. One connected recruitment system."
          intro="Each product covers one stage of the hiring lifecycle and passes its work to the next, so information gathered once is used throughout. Select a product to explore it."
        />
        <EcosystemDiagram
          nodes={products.map((p) => {
            const Icon = p.icon;
            return {
              id: p.id,
              name: p.name,
              stage: p.stage,
              status: p.status,
              summary: p.summary,
              features: p.features,
              icon: <Icon className="size-6" aria-hidden="true" />,
            };
          })}
        />
      </Section>

      {/* Workflow */}
      <Section tone="white" labelledBy="workflow-heading">
        <SectionHeader
          id="workflow-heading"
          title="How it fits into a search"
          intro="Technology handles the volume; recruiters own the judgement. The AI Recruitment Copilot supports the team at every stage."
        />
        <div className="overflow-x-auto pb-2">
          <ol className="flex min-w-[860px] items-stretch">
            {workflow.map((w, i) => (
              <Fragment key={w.stage}>
                <li
                  className={cn(
                    "flex flex-1 flex-col rounded-[var(--radius-card)] p-5",
                    w.human ? "bg-navy text-white" : "bg-paper ring-1 ring-line",
                  )}
                >
                  <span className={cn("text-[0.8rem] font-semibold", w.human ? "text-sky" : "text-blue")}>
                    {i + 1}. {w.stage}
                  </span>
                  <span className={cn("mt-3 text-[0.95rem] leading-snug font-semibold", w.human ? "text-white" : "text-navy")}>
                    {w.tool}
                  </span>
                  {w.human ? (
                    <span className="mt-auto pt-4 text-[0.78rem] text-white/60">Human-led</span>
                  ) : (
                    <span className="mt-auto pt-4 text-[0.78rem] text-slate">AI-assisted</span>
                  )}
                </li>
                {i < workflow.length - 1 ? (
                  <li aria-hidden="true" className="flex w-8 shrink-0 items-center justify-center">
                    <span className="h-px w-full bg-line-strong" />
                  </li>
                ) : null}
              </Fragment>
            ))}
          </ol>
          <div className="mt-3 flex min-w-[860px] items-center gap-3 rounded-[var(--radius-card)] bg-blue-50 px-5 py-4 text-[0.92rem] text-navy ring-1 ring-blue/15">
            <Sparkles className="size-4 shrink-0 text-blue" aria-hidden="true" />
            <span>
              <span className="font-semibold">AI Recruitment Copilot</span> across every stage: job descriptions,
              candidate communication and interview coordination.
            </span>
          </div>
        </div>
      </Section>

      {/* Product details */}
      <div className="bg-paper py-20 sm:py-28">
        <div className="container-page flex flex-col gap-24 sm:gap-32">
          {products.map((p, i) => {
            const Mock = productMocks[p.id];
            const Icon = p.icon;
            return (
              <section
                key={p.id}
                id={p.id}
                aria-labelledby={`${p.id}-title`}
                className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-blue text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <StatusBadge status={p.status} />
                  </div>
                  <h2 id={`${p.id}-title`} className="mt-6 text-h2 font-bold">
                    {p.name}
                  </h2>
                  <p className="mt-4 text-lead text-slate">{p.summary}</p>
                  <p className="mt-4 leading-relaxed">{p.description}</p>
                  <h3 className="mt-8 text-[1rem] font-bold">
                    {p.status === "available" ? "Features" : "Planned features"}
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[0.96rem]">
                        <Check className="mt-1 size-4 shrink-0 text-blue" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : undefined}>{Mock ? <Mock /> : null}</div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Roadmap and principles */}
      <Section id="roadmap" tone="white" labelledBy="roadmap-heading" className="scroll-mt-20">
        <SectionHeader
          id="roadmap-heading"
          title="Our technology vision"
          intro="HireBridge360 Intelligence is being built step by step, inside our own recruitment work. Here is where each product stands and the principles behind all of them."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {statusOrder
            .filter((s) => products.some((p) => p.status === s))
            .map((s) => (
              <div key={s} className="rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-line">
                <StatusBadge status={s} />
                <ul className="mt-5 space-y-3">
                  {products
                    .filter((p) => p.status === s)
                    .map((p) => (
                      <li key={p.id}>
                        <a
                          href={`#${p.id}`}
                          className="block rounded-[12px] bg-white p-4 font-semibold text-navy ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-card)]"
                        >
                          {p.name}
                          <span className="mt-1 block text-[0.85rem] font-normal text-slate">{p.summary}</span>
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </div>

        <ul className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((pr) => {
            const Icon = pr.icon;
            return (
              <li key={pr.title} className="border-t border-line pt-6">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <h3 className="mt-4 text-[1.08rem] font-bold">{pr.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{pr.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBand
        title="See what intelligent recruitment can do for your hiring."
        body="Our recruiters already work with AI-assisted sourcing and screening workflows. Talk to us about your requirements and how we'd approach them."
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
