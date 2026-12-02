/**
 * Site-wide configuration and verified business facts.
 *
 * GUARDRAIL: only put information here that has been verified by HireBridge360.
 * Any contact channel left as `null` is simply not rendered anywhere on the
 * site, so nothing unconfirmed ever reaches production.
 *
 * Contact channels can also be supplied through environment variables (see
 * .env.example) so they can be changed without a code edit.
 */

/**
 * Years of recruitment experience behind HireBridge360 (the team's journey since
 * 2010, not the age of the incorporated company). Change it here only.
 */
export const EXPERIENCE_YEARS = "15+";

const env = (key: string) => {
  const v = process.env[key];
  return v && v.trim().length > 0 ? v.trim() : null;
};

export const siteConfig = {
  name: "HireBridge360",
  tagline: "Bridging Great Talent with Great Opportunities.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://hirebridge360.com").replace(/\/$/, ""),
  locale: "en_IN",
  description:
    `HireBridge360 combines ${EXPERIENCE_YEARS} years of recruitment expertise with AI-powered talent intelligence to help businesses hire exceptional technology, management and leadership talent across India.`,

  contact: {
    /** Confirmed by HireBridge360 on 2 Dec 2026. */
    address: {
      lines: ["Unit 101, Oxford Towers", "39, Old Airport Road"],
      street: "Unit 101, Oxford Towers, 39, Old Airport Road",
      locality: "Bengaluru",
      region: "Karnataka",
      postalCode: "560008",
      country: "IN",
      countryName: "India",
    } as PostalAddress | null,
    /** Confirmed by HireBridge360 on 2 Dec 2026. */
    email: env("NEXT_PUBLIC_CONTACT_EMAIL") ?? "recruit@hirebridge360.com",
    phone: env("NEXT_PUBLIC_CONTACT_PHONE"),
    /** International format without "+" or spaces, e.g. 919800000000 */
    whatsapp: env("NEXT_PUBLIC_WHATSAPP_NUMBER"),
    linkedin: env("NEXT_PUBLIC_LINKEDIN_URL"),
  },

  /**
   * Search engine ownership verification codes (the `content` value of the
   * meta tag each tool gives you). Env vars override these.
   */
  verification: {
    google: env("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
    bing: env("NEXT_PUBLIC_BING_SITE_VERIFICATION"),
  },

  whatsappMessage: "Hi HireBridge360, I would like to discuss a recruitment requirement.",
} as const;

export type PostalAddress = {
  lines: string[];
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  countryName: string;
};

export const formatAddress = (a: PostalAddress) =>
  `${a.street}, ${a.locality} - ${a.postalCode}`;

export const mapsUrl = (a: PostalAddress) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${a.street}, ${a.locality} ${a.postalCode}, ${a.countryName}`,
  )}`;

export const whatsappUrl = (number: string, message: string = siteConfig.whatsappMessage) =>
  `https://wa.me/${number.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;

/** Primary navigation. Employers and Candidates sit in a dedicated group. */
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "AI Products" },
  { href: "/industries", label: "Industries" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export const audienceNav = [
  {
    href: "/employers",
    label: "For Employers",
    description: "Share a hiring requirement and see how we work.",
  },
  {
    href: "/candidates",
    label: "For Candidates",
    description: "Register your profile and explore opportunities.",
  },
] as const;

/**
 * Client logos. GUARDRAIL: only add organisations with a verified, authorised
 * client or engagement relationship, and written permission to show the logo.
 * While this list is empty, the homepage shows a text-led credibility section.
 *
 * Example entry:
 *   { name: "Acme Ltd", logo: "/clients/acme.svg", width: 120, height: 32 }
 */
export const clientLogos: { name: string; logo: string; width: number; height: number }[] = [
  // Provided by HireBridge360 on 2 Dec 2026 as client and engagement relationships.
  { name: "Adani", logo: "/clients/adani.svg", width: 113, height: 40 },
  { name: "Reliance", logo: "/clients/reliance.svg", width: 380, height: 263 },
  { name: "Mahindra", logo: "/clients/mahindra.svg", width: 699, height: 86 },
  { name: "Cisco", logo: "/clients/cisco.svg", width: 216, height: 114 },
  { name: "McAfee", logo: "/clients/mcafee.png", width: 960, height: 188 },
  { name: "Trellix", logo: "/clients/trellix.svg", width: 512, height: 128 },
  { name: "Nielsen", logo: "/clients/nielsen.svg", width: 512, height: 86 },
  { name: "DP World", logo: "/clients/dpworld.svg", width: 218, height: 136 },
  { name: "HeyGen", logo: "/clients/heygen.svg", width: 626, height: 371 },
];
