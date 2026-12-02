import Link from "next/link";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to HireBridge360 about your hiring requirements. Share the roles you need to fill and our team will get in touch. Office in Bengaluru, hiring across India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        path="/contact"
        title="Let's Build Your Next Great Team."
        lead="Tell us about your hiring requirements. Our team will connect with you to understand your needs and explore how HireBridge360 can support your recruitment goals."
      />

      <section aria-labelledby="contact-form-heading" className="bg-white py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="rounded-[var(--radius-panel)] bg-paper p-6 ring-1 ring-line sm:p-10 lg:col-span-8">
            <h2 id="contact-form-heading" className="text-[1.6rem] font-bold tracking-[-0.02em]">
              Send us an enquiry
            </h2>
            <p className="mt-2 mb-8 text-slate">All fields are required unless marked optional.</p>
            <EnquiryForm variant="contact" industries={[...industries.map((i) => i.name), "Other"]} />
          </div>

          <aside className="lg:col-span-4" aria-labelledby="contact-details-heading">
            <div className="lg:sticky lg:top-28">
              <h2 id="contact-details-heading" className="text-[1.3rem] font-bold">
                Our office
              </h2>
              <ContactDetails className="mt-6" />
              <div className="mt-10 border-t border-line pt-8">
                <h3 className="font-semibold text-navy">Looking for a job?</h3>
                <p className="mt-2 text-[0.95rem] text-slate">
                  This form is for employers. Candidates can register their profile and upload a resume on the
                  candidates page.
                </p>
                <Link
                  href="/candidates#register"
                  className="mt-4 inline-block font-semibold text-blue underline-offset-4 hover:underline"
                >
                  Register Your Profile
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
