# HireBridge360 website

Production website for HireBridge360 (https://hirebridge360.com): a multi-page recruitment and
talent solutions site with employer enquiries, candidate registration with resume upload,
an AI products showcase, and an Insights section managed through a CMS.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4,
Motion, Lucide icons, Zod. Content in Markdown, edited with Decap CMS.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional in development
npm run dev                  # http://localhost:3000
```

In development, form submissions and resumes are saved to `.data/` (git-ignored) and draft
articles are visible.

```bash
npm run build && npm start   # production build
npm run lint
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Routes: `/`, `/about`, `/solutions`, `/products`, `/industries`, `/employers`, `/candidates`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy-policy`, plus `sitemap.xml`, `robots.txt`, OG images |
| `src/app/api/` | `enquiry` (employer and contact forms), `candidate` (registration and resume), `cms/*` (CMS sign-in) |
| `src/app/globals.css` | Design tokens: colours, type scale, radii, shadows, motion |
| `src/components/ui/` | Design system primitives: Button, Badge, Section, form fields, Modal |
| `src/components/layout/` | Header, footer, logo, contact details, WhatsApp button |
| `src/components/sections/` | Reusable page sections: process explorer, timelines, grids, CTA band |
| `src/components/visuals/` | Hero bridge, ecosystem diagram, product concept mock-ups, article covers |
| `src/components/forms/` | Enquiry and candidate forms |
| `src/content/` | **Site facts and copy data**: brand, contact, services, products, industries, timeline |
| `src/lib/` | SEO helpers, validation, Markdown loader, lead handling (email, storage, CRM, spam) |
| `content/insights/`, `content/jobs/` | Articles and job listings (Markdown, editable in `/admin`) |

## Content guardrails

The site is built so unverified claims cannot slip through:

- **Contact channels** (`src/content/site.ts` and env vars): anything blank is not rendered.
- **Client logos** (`clientLogos` in `src/content/site.ts`): empty, so a text-led section is shown instead. Add only verified, authorised clients.
- **Product status** (`src/content/products.ts`): every product shows Available, In development or Coming soon. Nothing is marked Available yet.
- **Engagement models** (`src/content/company.ts`): Retained Search and Project-Based Recruitment are hidden (`offered: false`) until confirmed.
- **Years of experience**: `EXPERIENCE_YEARS` in `src/content/site.ts` (currently `15+`).
- **Articles**: `status: draft` articles never appear in production.
- **Jobs**: only listings with `status: open` appear.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md), [docs/CONTENT.md](docs/CONTENT.md) and
[docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md).
