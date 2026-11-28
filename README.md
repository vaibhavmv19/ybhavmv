# ybhavmv.in

Personal portfolio for Vaibhav M.V. Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run lint && npm run build
```

## Configure
Profile and social data live in `src/config/site.ts` and `src/config/profile.ts`. To add a project status, tech stack or links, fill the optional fields on the project; they only render when set.
To enable GitHub, set `GITHUB_USERNAME` (and optionally `GITHUB_TOKEN`). Until then the GitHub link and section are hidden.

## Add a news post
Create a Markdown file in `content/news/`. The filename becomes the URL, so `content/news/first-ship.md` is published at `/news/first-ship`.

```md
---
title: "Post title"
date: "2026-11-28"
summary: "One or two sentences shown on the news list and in search results."
tags: ["ZAWDX", "Build"]
project: "ZAWDX"
---

Opening paragraph.

## A section heading

More text with **bold**, [links](https://example.com), and lists.

- First point
- Second point
```

Posts are sorted by `date` (newest first). Files starting with `_` are ignored; copy `content/news/_template.md` to start a new one. The homepage shows the latest three, and `/news` lists everything. The sitemap updates automatically.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New, Project, import the repo (framework is detected as Next.js).
3. Add `GITHUB_USERNAME` under Environment Variables if you want the GitHub section, then Deploy.
4. Project Settings, Domains: add `ybhavmv.in` and `www.ybhavmv.in`, then set the DNS records Vercel shows at your domain registrar.
"# ybhavmv" 
"# zawdx" 
