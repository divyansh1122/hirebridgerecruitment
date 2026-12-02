# Insights articles

Each `.md` file in this folder is one article at `/insights/<file-name>`.
Edit through the CMS at `/admin`, or directly in Git.

```yaml
---
title: "Article title"
description: "One or two sentences for search results and cards."
category: "Technology Hiring"   # must match one of the categories in src/lib/content.ts
date: 2026-11-24                 # publication date
updated: 2026-12-01              # optional
author: "HireBridge360 Editorial Team"
featured: true                   # optional, shows as the featured article
image: /uploads/cover.jpg        # optional; a generated cover is used if omitted
imageAlt: "Description of the image"
status: draft                    # draft or published
---
```

- `status: draft` articles are visible only in development and on preview deployments
  (set `SHOW_DRAFTS=true`). They are excluded from the live site and the sitemap.
- Do not publish fabricated statistics, research or quotations. Cite real sources.
