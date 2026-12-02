import type { NextConfig } from "next";

/**
 * Canonical host. All traffic on the www host is permanently redirected here.
 * Change NEXT_PUBLIC_SITE_URL if the canonical domain ever changes.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hirebridge360.com";
const canonicalHost = new URL(siteUrl).host;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Self-contained server bundle for running on our own EC2 instance.
  output: "standalone",
  env: {
    // Resolved once at build time so server components never read the clock.
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // The CMS admin should never be indexed or framed by others.
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${canonicalHost}` }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/careers", destination: "/candidates", permanent: true },
      { source: "/jobs", destination: "/candidates", permanent: true },
    ];
  },
};

export default nextConfig;
