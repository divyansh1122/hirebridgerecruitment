# Deployment

## Current production setup (AWS, Mumbai)

| Piece | Where |
| --- | --- |
| Server | Existing EC2 instance `i-05939782a9033e6ae` (t3.small, Ubuntu 24.04), Elastic IP `13.235.38.13`, shared with the trading services |
| App | systemd service `hirebridge360`: Node 26 at `/opt/hirebridge360/node`, app at `/opt/hirebridge360/current` (last 3 releases kept), listening on `127.0.0.1:3000` |
| Resource limits | `MemoryMax=400M`, `CPUQuota=50%`, `Nice=10`, idle IO priority, so the site can't starve the trading desks |
| Web server | nginx site `/etc/nginx/sites-available/hirebridge360` (the `trading` and `default` sites are untouched); HTTPS by certbot |
| Secrets | `/etc/hirebridge360.env` (root:hirebridge, mode 640). Never commit it |
| Submissions and resumes | Private, encrypted S3 bucket `hirebridge360-website-leads` (all public access blocked) |
| Email | Amazon SES (ap-south-1), domain identity `hirebridge360.com` with DKIM |
| AWS credentials used by the app | IAM user `hirebridge360-website`, inline policy allowing only `s3:PutObject` on the bucket and `ses:SendEmail`/`ses:SendRawEmail` |
| DNS | GoDaddy |

### Deploying an update

```bash
aws login --region ap-south-1        # Windows PowerShell, if the session has expired
npm run deploy                       # builds locally, uploads, restarts, health-checks
```

To change secrets, edit a copy of the env file and run `ENV_FILE=/path/to/hirebridge360.env npm run deploy`.
Server access uses EC2 Instance Connect (a temporary 60-second key), so no SSH key is stored.

Useful commands on the server: `systemctl status hirebridge360`, `journalctl -u hirebridge360 -f`,
`sudo systemctl restart hirebridge360`. Roll back: point `/opt/hirebridge360/current` at an older folder in
`/opt/hirebridge360/releases/` and restart.

### SES sandbox

New SES accounts can only send to verified addresses. Notification emails go to your own verified inbox,
so this is fine. To send acknowledgement emails to people who submit forms (`SEND_ACKNOWLEDGEMENT=true`),
request production access in the SES console (free).

---

The sections below describe the alternative Vercel-based setup.

## Recommended hosting

| Need | Recommendation | Why |
| --- | --- | --- |
| Hosting | **Vercel** (Pro plan for a business site) | Built by the Next.js team; zero-config builds, automatic HTTPS, preview deployments for every change, env var management. Functions run in Mumbai (`bom1`, set in `vercel.json`). |
| Form email | **Resend** | Simple HTTP API, good deliverability once the domain is verified. |
| Private storage | **Cloudflare R2** (or AWS S3 `ap-south-1`) | S3-compatible private bucket for submissions and resumes; no egress fees on R2. |
| Spam protection | **Cloudflare Turnstile** | Free, privacy-friendly CAPTCHA alternative. |

Alternatives: any Node.js 20+ host (Railway, Render, a VPS with `npm run build && npm start`
behind Nginx). The app has no Vercel-specific code.

## 1. Repository

Push this repository to GitHub (private). Vercel deploys `main` to production and every
other branch or pull request to a preview URL.

## 2. Create the Vercel project

1. Vercel dashboard: **Add New, Project**, import the repository. Framework: Next.js (auto-detected).
2. Add environment variables from `.env.example` (**Settings, Environment Variables**):
   - Production: everything you have confirmed. Leave `SHOW_DRAFTS` unset.
   - Preview: same values, plus `SHOW_DRAFTS=true` to review draft articles.
3. Deploy.

## 3. Domain, DNS and HTTPS

Canonical domain: **`https://hirebridge360.com`** (apex, no `www`).

1. Vercel: **Settings, Domains**, add `hirebridge360.com` and `www.hirebridge360.com`.
   Set `www` to **redirect (308) to `hirebridge360.com`**. The app also redirects `www` itself.
2. At your domain registrar's DNS:
   - `A` record, host `@`, value `76.76.21.21`
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
   (Use the exact values Vercel shows; they may differ.)
3. Vercel issues and renews SSL certificates automatically. HSTS is sent by the app.
4. Check: `https://hirebridge360.com`, `http://hirebridge360.com` and `https://www.hirebridge360.com` all end at `https://hirebridge360.com`.

## 4. Email (Resend)

1. Create a Resend account, add domain `hirebridge360.com`, and add the DNS records it lists (SPF, DKIM, and optionally DMARC).
2. Create an API key and set `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL` (your inbox) and
   `LEAD_FROM_EMAIL` (e.g. `HireBridge360 Website <website@hirebridge360.com>`).

## 5. Private storage (Cloudflare R2)

1. Create a bucket, e.g. `hirebridge360-leads`. **Do not** enable public access.
2. Create an R2 API token with Object Read & Write on that bucket.
3. Set `S3_ENDPOINT` (`https://<account-id>.r2.cloudflarestorage.com`), `S3_BUCKET`,
   `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_REGION=auto`.

Objects are stored as `enquiries/<id>.json` and `candidates/<id>/profile.json` plus the resume.
Set a lifecycle or retention policy that matches the Privacy Policy.

Without storage or email configured, production form submissions fail with a clear message
rather than being lost silently.

## 6. CRM (optional)

Set `CRM_WEBHOOK_URL` to a Zoho Flow, HubSpot workflow, Zapier or Make webhook. Each lead is
POSTed as JSON (see `record` in `src/app/api/*/route.ts`). `CRM_WEBHOOK_SECRET` is sent as
`X-Webhook-Secret` for verification.

## 7. Spam protection (recommended)

Create a Turnstile widget for `hirebridge360.com`, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
`TURNSTILE_SECRET_KEY`. Honeypot, fill-time and rate-limit checks run regardless.

## 8. Analytics and Search Console

- **GA4**: create a property, set `NEXT_PUBLIC_GA_ID`. GA loads only after visitors accept the cookie banner.
  Key events: `generate_lead` (employer and contact forms) and `sign_up` (candidate registration). Mark them as conversions in GA4.
- **Search Console**: add the domain property (DNS TXT verification is best), or use the HTML tag method
  with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Submit `https://hirebridge360.com/sitemap.xml`.

## 9. CMS sign-in

See [CONTENT.md](CONTENT.md#setting-up-the-cms).

## Deploying changes

Push or merge to `main`. Vercel builds and deploys automatically; roll back from
**Deployments** in one click if needed.

## Credentials handover

Hold these in the company's own accounts (not a developer's personal account) and in a
password manager: GitHub organisation, Vercel team, domain registrar, Resend, Cloudflare (R2 and
Turnstile), Google Analytics and Search Console, GitHub OAuth app. Never commit secrets;
`.env*` files are git-ignored.
