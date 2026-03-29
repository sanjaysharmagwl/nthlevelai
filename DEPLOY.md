# NthLevelAI — Deployment Guide

## Live on GitHub Pages in 5 minutes

### Step 1: Create the GitHub repo

1. Go to https://github.com/new
2. Name it `nthlevelai` (or any name you want)
3. Set it to **Public**
4. Do NOT initialize with README (we'll push our own files)
5. Click **Create repository**

---

### Step 2: Push this project

Open a terminal in this `nthlevelai-nextjs/` folder and run:

```bash
git init
git add .
git commit -m "Initial commit — NthLevelAI Next.js"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nthlevelai.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

### Step 3: Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **GitHub Actions**
4. That's it — the workflow in `.github/workflows/deploy.yml` will run automatically

Wait ~2 minutes. Your site will be live at:
`https://YOUR_USERNAME.github.io/nthlevelai/`

> **Important (base path config)**  
> This project reads `NEXT_BASE_PATH` at build time:
> - Custom domain at root (`https://nthlevelai.com/`): leave `NEXT_BASE_PATH` empty
> - GitHub Pages repo subpath (`https://YOUR_USERNAME.github.io/nthlevelai/`): set `NEXT_BASE_PATH=/nthlevelai`
>
> Set it in GitHub: **Settings → Secrets and variables → Actions → Variables**.

---

### Step 4: Connect your custom domain (nthlevelai.com)

1. In your domain registrar (GoDaddy, Namecheap, etc.), add these DNS records:

   | Type  | Host | Value               |
   |-------|------|---------------------|
   | A     | @    | 185.199.108.153      |
   | A     | @    | 185.199.109.153      |
   | A     | @    | 185.199.110.153      |
   | A     | @    | 185.199.111.153      |
   | CNAME | www  | YOUR_USERNAME.github.io |

2. In GitHub → Settings → Pages → Custom domain: type `nthlevelai.com`
3. Check **Enforce HTTPS**
4. Make sure `NEXT_BASE_PATH` is empty for custom-domain root hosting

DNS changes take 10–60 minutes to propagate.

---

## Adding new AI concepts

All concepts live in one file: `data/nodes.ts`

```typescript
// Just add a new object to the NODES array:
{
  id: "reinforcement-learning",           // URL slug → /topic/reinforcement-learning
  title: "Reinforcement Learning",
  subtitle: "Learning by trial and reward",
  tier: 2,                                // 0=Spark, 1=Explorer, 2=Builder...
  icon: "🎮",
  children: ["q-learning", "policy-grad"], // IDs of child concepts
  related: ["supervised"],
  prereqs: ["ml"],
  depths: [
    { label: "🧒 Simple",   content: "<p>...</p>" },
    { label: "📘 Explained", content: "<p>...</p>" },
    { label: "⚡ Deep",      content: "<pre><code>...</code></pre>" },
  ],
},
```

Push to `main` → GitHub Actions builds and deploys automatically. No manual steps.

---

## Upgrading from static → dynamic (Phase 2)

When you're ready for user accounts, an AI tutor, and a database:

1. **Remove** `output: "export"` from `next.config.ts`
2. **Deploy to Vercel** instead of GitHub Pages:
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel --prod`
   - Connect your domain in Vercel dashboard
3. **Add Supabase** for auth and data (you already have it connected!)
4. **Add API routes** in `app/api/` for the AI tutor

Zero component rewrites. The routing, data layer, and UI all carry forward intact.

---

## Local development

```bash
npm install
npm run dev
# → http://localhost:3000
```
