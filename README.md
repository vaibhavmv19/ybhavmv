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
All profile data lives in `src/config/site.ts`. To add a project status, tech stack or links, fill the optional fields on the project; they only render when set.
To enable GitHub, set `GITHUB_USERNAME` (and optionally `GITHUB_TOKEN`). Until then the GitHub link, nav item and section are hidden.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New, Project, import the repo (framework is detected as Next.js).
3. Add `GITHUB_USERNAME` under Environment Variables if you want the GitHub section, then Deploy.
4. Project Settings, Domains: add `ybhavmv.in` and `www.ybhavmv.in`, then set the DNS records Vercel shows at your domain registrar.
"# ybhavmv" 
