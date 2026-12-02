import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessExplorer } from "@/components/sections/ProcessExplorer";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { employerReasons, engagementModels } from "@/content/company";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "For Employers: Share Your Hiring Requirements",
  description:
    "Hire technology professionals, managers and senior leaders with HireBridge360. Share your hiring requirement and our team will get in touch.",
  path: "/employers",
});

export default function EmployersPage() {
  const offered = engagementModels.filter((m) => m.offered);
  return (
    <>
      <PageHero
        crumb="For Employers"
        path="/employers"
        title="Find the Right Talent. Build Your Next Success Story."
        lead="From specialised technology professionals to experienced business leaders, HireBridge360 helps organisations identify and hire talent that moves their business forward."
        actions={
          <>
            <ButtonLink href="#hiring-form" size="lg">
              Share Your Hiring Requirements
            </ButtonLink>
            <ButtonLink href="#process" size="lg" variant="secondary">
              See how we work
            </ButtonLink>
          </>
        }
      />

      {/* Why */}
      <Section tone="white" labelledBy="employer-why-heading">
        <SectionHeader
          id="employer-why-heading"
          title="Why Work With HireBridge360?"
          intro="Experienced recruiters, supported by intelligent tools, focused on the quality of every hire and the time it takes."
        />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
          {employerReasons.map((r) => {
            const Icon = r.icon;
            return (
              <li key={r.title} className="flex flex-col gap-5 bg-white p-7">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <span className="text-[1.02rem] font-semibold leading-snug text-navy">{r.title}</span>
              </li>
            );
          })}
          <li className="flex flex-col justify-between gap-5 bg-navy p-7">
            <span className="text-[1.02rem] font-semibold leading-snug text-white">Ready to start?</span>
            <a href="#hiring-form" className="font-semibold text-sky underline-offset-4 hover:underline">
              Share your requirement
            </a>
          </li>
        </ul>
      </Section>

      {/* Process */}
      <Section id="process" labelledBy="employer-process-heading" className="scroll-mt-20">
        <SectionHeader
          id="employer-process-heading"
          title="Our recruitment process"
          intro="Six stages from first conversation to joining day, with a clear output at each one."
        />
        <ProcessExplorer />
      </Section>

      {/* Engagement models */}
      <Section tone="white" labelledBy="models-heading">
        <SectionHeader
          id="models-heading"
          title="Hiring engagement models"
          intro="We agree the right model for each requirement. Commercial terms are discussed and confirmed with you before any search begins."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offered.map((m) => (
            <li key={m.title} className="flex flex-col rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-line">
              <h3 className="text-[1.1rem] font-bold">{m.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">{m.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Form */}
      <section id="hiring-form" aria-labelledby="form-heading" className="scroll-mt-20 bg-paper py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="form-heading" className="text-h2 font-bold">
              Hiring consultation
            </h2>
            <p className="mt-5 text-lead text-slate">
              Tell us about the roles you need to fill. A member of our team will review your requirement and
              contact you to discuss it.
            </p>
            <ol className="mt-10 space-y-5 border-l border-line-strong pl-6">
              {[
                "Share your requirement using this form",
                "We call you to understand the role and context",
                "We agree the approach and start the search",
              ].map((s, i) => (
                <li key={s} className="relative text-[0.95rem] text-navy">
                  <span className="absolute top-0.5 -left-[33px] grid size-4.5 place-items-center rounded-full bg-blue text-[0.65rem] font-bold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-line pt-8">
              <ContactDetails />
            </div>
          </div>
          <div className="rounded-[var(--radius-panel)] bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-10 lg:col-span-8">
            <EnquiryForm variant="employer" industries={[...industries.map((i) => i.name), "Other"]} />
          </div>
        </div>
      </section>
    </>
  );
}
