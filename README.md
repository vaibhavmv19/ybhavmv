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
To enable GitHub, set `GITHUB_USERNAME` (and optionally `GITHUB_TOKEN`). Until then the GitHub link is hidden.

## Structure
Every section has its own URL: `/about`, `/now`, `/focus`, `/lab`, `/projects`, `/news`, `/technology`, `/principles` and `/contact`. Navigation, footer links, the command palette and the sitemap all read from `src/config/navigation.ts`, so adding a section there wires it up everywhere.

The WhatsApp widget lives in `src/components/WhatsAppWidget.tsx`. Its invitation copy and quick-reply intents are local to that file; the phone number comes from `site.whatsapp`.

## Search visibility
Titles, descriptions and keywords live in `src/config/site.ts` and `src/app/layout.tsx`. The root layout emits Person, Organization (ZAWDX) and WebSite JSON-LD; the homepage adds ProfilePage, and each news post adds BlogPosting. `src/app/robots.ts` points crawlers at `src/app/sitemap.ts`, `/news/rss.xml` is an RSS feed, and `/llms.txt` is a plain-text profile for AI crawlers.

To verify the domain, set `GOOGLE_SITE_VERIFICATION` and/or `BING_SITE_VERIFICATION` (see `.env.example`). After a production deploy, `npm run indexnow` submits every sitemap URL to IndexNow (Bing, Yandex and partners). Google does not use IndexNow; submit `https://ybhavmv.in/sitemap.xml` in Google Search Console instead.

### Get indexed faster
1. Verify `ybhavmv.in` in Google Search Console (DNS TXT is the most durable method) and submit the sitemap.
2. Use URL Inspection → Request indexing for `/`, `/about`, `/projects` and each news post.
3. Add `https://ybhavmv.in` to your LinkedIn profile and ZAWDX company page, GitHub profile, Instagram bio and X bio.
4. Publish a news post when something ships, then share the link on LinkedIn.
5. Recheck `site:ybhavmv.in` weekly. A new domain usually takes days to weeks to appear.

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
3. Add `GITHUB_USERNAME` under Environment Variables if you want the GitHub link, then Deploy.
4. Project Settings, Domains: add `ybhavmv.in` and `www.ybhavmv.in`, then set the DNS records Vercel shows at your domain registrar.
