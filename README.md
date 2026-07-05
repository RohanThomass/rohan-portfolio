# Rohan Battepati — Data Science Portfolio

A production-ready personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, and
Framer Motion. Content is generated from your resume: CodSoft internship, the Credit Card Fraud
Detection and Paddy Yield Prediction projects, skills, education, and certifications.

## Stack

- Next.js 15 (App Router, static export)
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Plotly.js (confusion matrix, ROC curve, feature importance, model comparison charts)
- lucide-react (icons)
- Self-hosted fonts via `@fontsource` (Space Grotesk, Inter, JetBrains Mono) — no external font
  requests at build or runtime
- Live GitHub API + `ghchart.rshah.org` for the contribution graph

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you publish

1. **Metrics are placeholders.** `data/projects.ts` has a note at the top: the model-comparison
   numbers, confusion-matrix cells, ROC points, and feature-importance scores are illustrative so
   the charts render correctly out of the box. Swap them for your real evaluation numbers from
   each project before this goes live.
2. **Resume file.** `public/resume.pdf` was generated from your uploaded `.docx`. Re-export it
   any time you update your resume and drop it in the same path.
3. **GitHub username.** Live stats pull from `RohanThomass` (set in `lib/github.ts` and
   `components/Contact.tsx` / `Nav.tsx`). Update if that ever changes.
4. **Domain.** `app/layout.tsx` and `app/sitemap.ts` use a placeholder domain
   (`https://rohanbattepati.dev`). Swap it for your real domain once you have one, or your GitHub
   Pages URL.

## Deploying to GitHub Pages

This project is pre-configured for static export (`output: 'export'` in `next.config.mjs`), which
GitHub Pages can serve directly.

1. Push this project to a GitHub repository, e.g. `rohan-portfolio`.
2. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
           env:
             NEXT_PUBLIC_BASE_PATH: /rohan-portfolio
         - uses: actions/upload-pages-artifact@v3
           with:
             path: out
     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

   Replace `/rohan-portfolio` with your actual repo name (skip `NEXT_PUBLIC_BASE_PATH` entirely if
   deploying to a `<username>.github.io` root repo).

3. In the repo, go to **Settings → Pages** and set the source to **GitHub Actions**.
4. Push to `main` — the site will build and publish automatically to
   `https://<username>.github.io/rohan-portfolio/`.

### Deploying elsewhere instead

The `out/` folder produced by `npm run build` is a plain static site — you can also drop it on
Vercel (recommended: just import the repo, no static export needed there, remove `output: 'export'`
from `next.config.mjs` to get full Next.js features), Netlify, or any static host.

## Project structure

```
app/                Layout, home page, SEO routes (sitemap, robots)
components/         All UI sections (Hero, About, Skills, Pipeline, Projects, GitHub, etc.)
components/charts/  Plotly chart components used inside project case studies
data/projects.ts     Project case-study content (edit metrics here)
lib/github.ts        GitHub API client
public/              Static assets: profile photo, resume.pdf
```
