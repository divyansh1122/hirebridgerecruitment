# Launch checklist

## Facts to confirm before going live

- [ ] **Brand and domain**: HireBridge360 / hirebridge360.com.
- [ ] **Incorporation year (2026)** and the journey milestones on `/about`.
- [ ] **15+ years**: confirm it describes the team's recruitment experience (the copy attributes it that way).
- [ ] **Product statuses** in `src/content/products.ts`. Currently AI Talent Sourcing and AI Resume Intelligence are *In development*; the other three are *Coming soon*. Mark something *Available* only if it is in real use.
- [ ] **Engagement models**: should Retained Search and Project-Based Recruitment be shown? (`offered` in `src/content/company.ts`)
- [ ] **Industries and solutions**: remove any the team cannot genuinely support.
- [ ] **Contact channels**: business email, phone, WhatsApp Business number, LinkedIn page. Office address is set.
- [ ] **Client logos**: only with written permission.
- [ ] **Privacy Policy**: have it reviewed by legal counsel (DPDP Act 2023).
- [ ] **Draft articles**: review the four drafts in `content/insights/`, and publish those you approve.

## Technical

- [ ] Env vars set in Vercel (Production and Preview).
- [ ] Resend domain verified; send a test enquiry and a test candidate registration; check the inbox, bucket and CRM.
- [ ] R2 bucket confirmed private.
- [ ] Domain and HTTPS: apex, `http://` and `www` all redirect to `https://hirebridge360.com`.
- [ ] `robots.txt` and `sitemap.xml` reachable; sitemap submitted in Search Console.
- [ ] GA4 receives data after accepting cookies; `generate_lead` and `sign_up` marked as conversions.
- [ ] Lighthouse on `/`, `/employers` and `/products` (mobile and desktop).
- [ ] Manual pass on Safari (iPhone), Chrome (Android), Firefox and Edge.
