import { Compass, FileLock2, Handshake, MessageCircle, ShieldCheck, Trash2, UserCheck } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { CandidateForm } from "@/components/forms/CandidateForm";
import { JobList } from "@/components/sections/JobList";
import { PageHero } from "@/components/sections/PageHero";
import { getOpenJobs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "For Candidates: Opportunities and Profile Registration",
  description:
    "Register your profile with HireBridge360 and connect with recruiters who understand your skills, experience and career goals. Explore current opportunities.",
  path: "/candidates",
});

const support = [
  {
    title: "Conversations, not just applications",
    body: "A recruiter talks to you about your experience and what you want next before putting you forward for anything.",
    icon: MessageCircle,
  },
  {
    title: "Roles that fit your direction",
    body: "We match opportunities to your skills, preferred locations and career goals, and tell you honestly when a role isn't the right fit.",
    icon: Compass,
  },
  {
    title: "Support through the process",
    body: "Interview preparation, clear feedback where we can share it, and help with offer conversations.",
    icon: Handshake,
  },
];

const privacyPoints = [
  {
    icon: FileLock2,
    text: "Your details and resume are stored privately and are only accessible to the HireBridge360 recruitment team.",
  },
  {
    icon: UserCheck,
    text: "We never share your profile with an employer without discussing the specific role with you first.",
  },
  {
    icon: ShieldCheck,
    text: "Your information is used only for recruitment purposes. We don't sell it or use it for unrelated marketing.",
  },
  {
    icon: Trash2,
    text: "You can ask us to update or delete your information at any time.",
  },
];

export default function CandidatesPage() {
  const jobs = getOpenJobs();
  return (
    <>
      <PageHero
        crumb="For Candidates"
        path="/candidates"
        title="Your Next Opportunity Starts Here."
        lead="Discover career opportunities and connect with recruitment professionals who understand your skills, experience and career aspirations."
        actions={
          <>
            <ButtonLink href="#register" size="lg">
              Register Your Profile
            </ButtonLink>
            <ButtonLink href="#opportunities" size="lg" variant="secondary">
              Explore Opportunities
            </ButtonLink>
          </>
        }
      />

      {/* Opportunities */}
      <Section id="opportunities" tone="white" labelledBy="jobs-heading" className="scroll-mt-20">
        <SectionHeader
          id="jobs-heading"
          title="Explore Opportunities"
          intro="Current openings we are recruiting for. Each listing is a verified, live requirement."
        />
        {jobs.length > 0 ? (
          <JobList jobs={jobs} />
        ) : (
          <div className="flex flex-col items-start gap-6 rounded-[var(--radius-panel)] bg-paper p-8 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="max-w-xl text-[1.2rem] font-semibold leading-snug text-navy">
              New opportunities are coming soon. Register your profile to stay connected.
            </p>
            <ButtonLink href="#register">Register Your Profile</ButtonLink>
          </div>
        )}
      </Section>

      {/* Career support */}
      <Section labelledBy="support-heading">
        <SectionHeader
          id="support-heading"
          title="Career support"
          intro="We connect professionals with opportunities that match their experience and ambitions, and we're straightforward about what's realistic. We don't guarantee placements, but we do promise a considered, respectful process."
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {support.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-line">
                <Icon className="size-6 text-blue" aria-hidden="true" />
                <h3 className="mt-5 text-[1.1rem] font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Registration */}
      <section id="register" aria-labelledby="register-heading" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="register-heading" className="text-h2 font-bold">
              Submit Your Resume
            </h2>
            <p className="mt-5 text-lead text-slate">
              Register once and our recruiters will consider you for relevant roles as they open.
            </p>
            <div className="mt-10 rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-line">
              <h3 className="text-[1.05rem] font-bold">Confidential candidate registration</h3>
              <ul className="mt-5 space-y-4">
                {privacyPoints.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.text} className="flex items-start gap-3 text-[0.92rem] leading-relaxed">
                      <Icon className="mt-0.5 size-4.5 shrink-0 text-blue" aria-hidden="true" />
                      {p.text}
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/privacy-policy#candidates"
                className="mt-5 inline-block text-[0.92rem] font-semibold text-blue underline-offset-4 hover:underline"
              >
                How we handle candidate data
              </Link>
            </div>
          </div>
          <div className="rounded-[var(--radius-panel)] bg-paper p-6 ring-1 ring-line sm:p-10 lg:col-span-8">
            <CandidateForm />
          </div>
        </div>
      </section>
    </>
  );
}
