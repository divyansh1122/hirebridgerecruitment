import Link from "next/link";
import { formatAddress, siteConfig } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { CookieSettingsButton } from "@/components/analytics/CookieSettingsButton";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How HireBridge360 collects, uses, stores and protects personal information shared by employers, candidates and website visitors.",
  path: "/privacy-policy",
});

/** Update this date whenever the policy text changes. */
const LAST_UPDATED = "2 December 2026";

export default function PrivacyPolicyPage() {
  const { address, email } = siteConfig.contact;
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        path="/privacy-policy"
        title="Privacy Policy"
        lead={`How ${siteConfig.name} collects, uses and protects your personal information. Last updated ${LAST_UPDATED}.`}
      />
      <div className="bg-white py-16 sm:py-20">
        <article className="container-page">
          <div className="prose-hb">
            <p>
              This policy explains how {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal
              information collected through this website, including from employers who share hiring
              requirements, candidates who register their profiles, and visitors who browse the site. We process
              personal data in line with applicable Indian law, including the Digital Personal Data Protection
              Act, 2023.
            </p>

            <h2 id="information-we-collect">Information we collect</h2>
            <h3>From employers and enquiries</h3>
            <p>
              When you submit a hiring requirement or contact enquiry, we collect your name, work email, phone
              number, company, designation, industry, details of your hiring requirement and any message you
              include.
            </p>
            <h3 id="candidates">From candidates</h3>
            <p>
              When you register your profile, we collect your name, email, phone number, current and preferred
              locations, total experience, current designation, functional domain and your resume, along with
              any information your resume contains. We also record that you gave consent and when.
            </p>
            <h3>Automatically</h3>
            <p>
              Our servers record basic technical information such as IP address and browser type to keep the
              site secure and prevent spam. If you accept analytics cookies, we also collect anonymised usage
              information as described in the cookies section below.
            </p>

            <h2 id="how-we-use">How we use your information</h2>
            <ul>
              <li>To respond to enquiries and discuss hiring requirements with employers.</li>
              <li>
                To assess candidate profiles for relevant opportunities and contact candidates about them.
              </li>
              <li>
                To share a candidate&rsquo;s profile with a prospective employer, only after discussing the specific
                role with the candidate.
              </li>
              <li>To operate, secure and improve this website.</li>
              <li>To meet legal and regulatory obligations.</li>
            </ul>
            <p>
              We do not sell personal information, and we do not use candidate information for unrelated
              marketing.
            </p>

            <h2 id="technology">Use of technology and AI</h2>
            <p>
              We may use software tools, including AI-assisted tools, to help organise resumes, identify relevant
              skills and match candidates with roles. These tools support our recruiters; decisions about
              candidates are made by people.
            </p>

            <h2 id="storage">Storage and security</h2>
            <p>
              Submissions and resumes are stored in private, access-controlled storage and sent to our team over
              encrypted connections. Access is limited to people at {siteConfig.name} who need it to provide our
              services. We use reputable service providers for hosting, storage and email, and require them to
              protect the data they process for us.
            </p>

            <h2 id="retention">How long we keep information</h2>
            <p>
              We keep enquiry information for as long as needed to respond and manage any resulting engagement.
              We keep candidate profiles while they remain useful for matching you with opportunities, and delete
              them when you ask us to or when they are no longer needed for that purpose.
            </p>

            <h2 id="your-rights">Your rights</h2>
            <p>
              You can ask us to access, correct, update or delete your personal information, or withdraw your
              consent at any time. Withdrawing consent does not affect processing that took place before you
              withdrew it.
            </p>

            <h2 id="cookies">Cookies and analytics</h2>
            <p>
              The website works without non-essential cookies. If you accept analytics cookies, we use Google
              Analytics to understand how visitors use the site, for example which pages are visited and whether
              forms are submitted. IP addresses are anonymised and we do not use advertising cookies. You can
              change your choice at any time.
            </p>
            <p>
              <CookieSettingsButton />
            </p>

            <h2 id="changes">Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The date at the top of the page shows when it was last
              changed.
            </p>

            <h2 id="contact">Contact and grievances</h2>
            <p>
              For questions about this policy, to exercise your rights, or to raise a grievance about how your data
              has been handled, contact us
              {email ? (
                <>
                  {" "}
                  at <a href={`mailto:${email}`}>{email}</a>
                </>
              ) : (
                <>
                  {" "}
                  through our <Link href="/contact">contact page</Link>
                </>
              )}
              {address ? <> or write to us at {formatAddress(address)}</> : null}.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
