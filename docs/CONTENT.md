# Updating content

## Where things live

| To change | Edit |
| --- | --- |
| Contact email, phone, WhatsApp, LinkedIn | Environment variables (`NEXT_PUBLIC_CONTACT_*` etc.), then redeploy |
| Office address, brand name, years of experience | `src/content/site.ts` |
| Client logos | Add SVG/PNG to `public/clients/`, then add an entry to `clientLogos` in `src/content/site.ts` |
| Services | `src/content/solutions.ts` |
| AI product details and **status** | `src/content/products.ts` |
| Industries | `src/content/industries.ts` |
| Process, timeline, values, engagement models, form options | `src/content/company.ts` |
| Articles | `/admin` (Insights articles) or `content/insights/*.md` |
| Job openings | `/admin` (Job listings) or `content/jobs/*.md` |
| Privacy Policy | `src/app/privacy-policy/page.tsx` (update `LAST_UPDATED`) |

## Publishing an article

1. Go to `https://hirebridge360.com/admin` and sign in with GitHub.
2. **Insights articles, New Article**. Fill in the fields. Leave **Status: draft** while writing.
3. Save. With the editorial workflow, the change goes through Draft, In review and Ready; publishing commits it to Git.
4. When the article is ready to go live, set **Status: published** and publish. The site redeploys in a minute or two.

Rules: no invented statistics, research, client stories or quotes. Cite real sources with links.

## Posting a job

**Job listings, New Job** in `/admin`. Set **Status: open** to show it on `/candidates`, and **closed**
to remove it. Only post verified, live openings. Applications arrive like candidate registrations,
with the job referenced.

## Setting up the CMS

1. In `public/admin/config.yml`, set `backend.repo` to the GitHub repository (e.g. `your-org/hirebridgerecruitment`).
2. Create a GitHub OAuth App (GitHub, Settings, Developer settings, OAuth Apps):
   - Homepage URL: `https://hirebridge360.com`
   - Authorization callback URL: `https://hirebridge360.com/api/cms/callback`
3. Set `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET` in Vercel and redeploy.
4. Editors need write access to the repository.

Local editing without GitHub: run `npx decap-server` alongside `npm run dev` and open
`http://localhost:3000/admin/index.html`.

## Maintenance

- **Monthly**: `npm outdated`, then update patch and minor versions, run `npm run build`, and check the preview deployment.
- **Quarterly**: review the Privacy Policy, product statuses, and clean up old submissions in storage per the retention policy.
- After any change, check the preview URL on desktop and mobile before merging to `main`.
