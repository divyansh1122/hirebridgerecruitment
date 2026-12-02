import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="container-page max-w-2xl">
        <p className="text-[0.95rem] font-semibold text-blue">Page not found</p>
        <h1 className="mt-4 text-h1 font-extrabold">This page doesn&rsquo;t exist or has moved.</h1>
        <p className="mt-6 text-lead text-slate">
          Check the address, or go to one of these pages instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/solutions" variant="secondary">
            Explore Our Solutions
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
