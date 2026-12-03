# Abid Dasurkar — Full Stack AI Engineer Portfolio

Static-exported Next.js 16 portfolio deployed on GitHub Pages at **https://abiddasurkar.github.io/portfolio/**.

## Highlights
- **Role & Experience:** Full Stack AI Engineer at **Synechron** (4+ years), consulting for **Mashreq Bank (UAE)** and previously **Everest Re**.
- **Theme:** Tailored Coat Navy (`#172554` / `#1e3a8a` / `#38bdf8`) with Light (`#FAF9F6`) and Dark (`#080c14`) mode support.
- **Discovery & SEO:** Dynamic `sitemap.xml` ([src/app/sitemap.js](src/app/sitemap.js)), `robots.txt` ([src/app/robots.js](src/app/robots.js)), machine-readable summary ([public/llms.txt](public/llms.txt)), and JSON-LD structured data on all 25 static pages.

## Local Development & Verification

```bash
npm install
npm run dev          # Local Next.js dev server
npm run lint         # ESLint check
npm run build:gh     # Static export with /portfolio basePath + Windows RSC normalization
npm run test:seo     # Static HTML, asset, sitemap, robots, llms.txt & mojibake audit
npm run test:e2e     # Headless Chrome E2E verification across 8 modules
```

## CI & Security Workflows
- **Deploy ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)):** Runs `npm run lint`, `npm run build:gh`, `npm run test:seo`, and `npm run test:e2e`, then publishes `out/` to `gh-pages`.
- **CodeQL ([.github/workflows/codeql.yml](.github/workflows/codeql.yml)):** Static security & quality analysis for `javascript-typescript`.
- **Dependency Audit ([.github/workflows/dependency-review.yml](.github/workflows/dependency-review.yml)):** Runs `npm audit --audit-level=high` on PRs targeting `main`.
- **Dependabot ([.github/dependabot.yml](.github/dependabot.yml)):** Weekly npm & GitHub Actions dependency updates.
