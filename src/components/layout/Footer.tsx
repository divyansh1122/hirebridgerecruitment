import Link from "next/link";
import { siteConfig } from "@/content/site";
import { solutions } from "@/content/solutions";
import { ContactDetails } from "./ContactDetails";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/products", label: "HireBridge360 Intelligence" },
      { href: "/industries", label: "Industries" },
      { href: "/insights", label: "Insights" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Solutions",
    links: solutions.slice(0, 6).map((s) => ({ href: `/solutions#${s.id}`, label: s.title })),
  },
  {
    title: "Work with us",
    links: [
      { href: "/employers", label: "For Employers" },
      { href: "/employers#hiring-form", label: "Share a hiring requirement" },
      { href: "/candidates", label: "For Candidates" },
      { href: "/candidates#register", label: "Register your profile" },
    ],
  },
];

export function Footer() {
  const year = process.env.NEXT_PUBLIC_BUILD_YEAR;
  return (
    <footer className="on-dark bg-navy-900 text-white/70" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page">
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-[1.35rem] font-semibold leading-snug tracking-[-0.015em] text-white">
            Hiring for a role that matters? Tell us about it and we&rsquo;ll take it from there.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/employers#hiring-form"
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-blue px-5 font-semibold text-white hover:bg-blue-600"
            >
              Hire Talent
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] px-5 font-semibold text-white ring-1 ring-inset ring-white/25 hover:ring-white/60"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="HireBridge360 home" className="inline-block rounded-md">
              <Logo onDark />
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">{siteConfig.tagline}</p>
            <ContactDetails onDark className="mt-8" />
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[0.95rem] font-semibold text-white">{col.title}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[0.93rem] transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[0.85rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="hover:text-white" prefetch={false}>
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
