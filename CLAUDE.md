# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a GitHub Pages personal site branded as **Lyranova — Freelance Solution Architect & Full-Stack Engineer**, built with **Next.js 16** (App Router, static export, Turbopack), **React 19** and **lucide-react 1.x**, served on the custom domain `lyranova.com.au` (see `public/CNAME`).

## Repository structure

```
app/
  layout.js           — Root layout: site metadata, global CSS, .lx-page wrapper, skip link, sticky <Nav> + <main> + <Footer>
  page.js             — Home page (markup)
  page-content.js     — Home page copy and metadata (ENGAGEMENT_MODELS, STATS, CORE_STACK, PAIN_POINTS, SERVICES, WHY_ME, INDUSTRIES)
  services/
    page.js           — Services page (markup)
    page-content.js   — Services copy and metadata (ENGAGEMENT_MODELS, SERVICE_PRODUCTS, PROCESS_STEPS)
  about/
    page.js           — About page (markup)
    page-content.js   — About copy and metadata (DIFFERENTIATORS, CERTIFICATIONS, WORK_MODES)
  contact/
    page.js           — Contact page (server; exports metadata)
    ContactPage.js    — 'use client' component: form state, inline validation, Formspree submission
    ContactPage-content.js — Formspree endpoint, contact details, service options, "what I'll cover" list
  not-found.js        — 404 page (exported as out/404.html)
  icon.svg            — Favicon
  robots.js           — Generates robots.txt (needs `export const dynamic = 'force-static'`)
  sitemap.js          — Generates sitemap.xml from PAGES in lib/site.js (needs `force-static`)

components/
  Nav.js              — 'use client' nav: links, "Get in touch" button, mobile menu below 768px
  Footer.js           — Server component footer
  ProcessSteps.js     — "How it works" section (Home, Services)
  CtaBand.js          — "Have a project in mind?" closing band (Home, Services, About)

lib/
  site.js             — SITE_URL, SITE_NAME, CONTACT_EMAIL, LOCATION, PAGES (nav, footer + sitemap) and pageMetadata() helper

scripts/
  fix-windows-export.mjs — postbuild workaround for a Next 16 export bug on Windows (no-op on Linux)

css/
  design-system.css   — design tokens, typography, layout helpers (.nb-container, .nb-eyebrow, etc.)
  components.css      — Photon component styles: buttons, badges, cards, icon badges, stats, form inputs
  layout.css          — page layout (lx-* classes): nav, footer, sections, grids, every page, responsive rules

public/
  CNAME               — custom domain (lyranova.com.au), copied into out/ at build
  fonts/              — self-hosted IBM Plex Mono (400/500/600) and IBM Plex Sans (400/700) as woff2
  icons/
    lyranova-mark-dark.svg  — Lyranova sparkle logo mark, bright variant (for dark backgrounds)
    lyranova-mark-light.svg — Lyranova sparkle logo mark, deep-blue variant (for light backgrounds; used in Nav/Footer)

.github/workflows/deploy.yml — GitHub Actions (Node 24): npm ci → lint → build → deploy out/ to GitHub Pages
```

Not part of the site: `.design-sync/` and `ds-src/` support syncing the design system to Claude Design (see `.design-sync/NOTES.md`).

## How the site works

- **Framework** — Next.js 16 App Router with `output: 'export'` and `trailingSlash: true` (generates static HTML in `out/`, e.g. `out/about/index.html`). No server at runtime: no API routes, middleware, server actions or dynamic routes without `generateStaticParams`. Any metadata route (`robots.js`, `sitemap.js`, etc.) must export `dynamic = 'force-static'` or the build fails.
- **Node** — Next 16 needs Node 20.9+; CI uses Node 24.
- **Icons** — `lucide-react` npm package; import named components e.g. `import { ArrowRight } from 'lucide-react'`. Icon lists live in the `*-content.js` files as JSX.
- **Navigation** — `components/Nav.js` is a client component; `usePathname()` highlights the active link and `useEffect` handles Escape and scroll lock while the mobile menu is open. It sits in a sticky `.lx-sticky` wrapper in `app/layout.js`.
- **Layout and breakpoints** — the design comes from the "Lyranova website redesign" canvas in Claude Design (page "2 · Proposed — desktop", plus "3 · Proposed — tablet & mobile"). `css/layout.css` follows that design's `lx.css`. Breakpoints are container queries on `.lx-page` (tablet ≤ 1023px, mobile ≤ 767px), not media queries.
- **Contact form** — `app/contact/ContactPage.js` is a client component; posts the form to Formspree (endpoint in `ContactPage-content.js`) and uses `useState` for submitting/success/error states.
- **CSS** — global CSS files in `css/` imported in `app/layout.js`. Font paths use absolute `/fonts/...` URLs served from `public/`. No inline `style={{}}`; add a class instead.
- **Imports** — use the `@/` alias (`jsconfig.json`) for project files, e.g. `import { SITE_URL } from '@/lib/site'`.
- **Metadata** — build page metadata with `pageMetadata({ title, path, description })` from `lib/site.js`. Next replaces (not merges) the layout's `openGraph`, so don't hand-write a partial `openGraph` object.
- **Links** — internal `href`s end in `/` (e.g. `/services/`) to match `trailingSlash: true`.
- **Windows builds** — Next 16.5 writes page prefetch files to the wrong path on Windows, which makes in-site links show a blank page. `npm run build` runs `scripts/fix-windows-export.mjs` afterwards to correct it. Remove the script and the `postbuild` entry once Next.js fixes the bug.

## Conventions

- **Headings** — one `<h1>` per page; don't skip levels. Heading tags carry no size — the class sets it, so pick the tag for structure and the class for looks.
- **Icons** — decorative lucide icons get `aria-hidden="true"`.
- **Copy** — UK English; use typographic apostrophes (’) or `&apos;` in JSX, not a bare `'` (the linter rejects it).
- **Lists** — use a stable value (usually `title`) as the React `key`, not the array index.

## Editing content

- **Copy** — edit the relevant `page-content.js` (or `ContactPage-content.js`) file.
- **Structure / markup** — edit the relevant `app/*/page.js` file.
- **New page** — add `app/<name>/page.js` (metadata via `pageMetadata`), then add it to `PAGES` in `lib/site.js` (nav, footer and sitemap all read it).
- **Styles / design tokens** — edit `css/design-system.css` for tokens, `css/components.css` for component styles, `css/layout.css` for page layouts.
- **Nav / footer** — edit `components/Nav.js` or `components/Footer.js` once; changes apply to all pages.

## Development

```bash
npm run dev    # start dev server at localhost:3000
npm run build    # static export → out/
npm run lint     # ESLint (eslint-config-next, core web vitals)
npm run preview  # serve out/ locally to check the built site
```

There are no tests; `npm run lint` and `npm run build` are the checks, and CI runs both. `next start` does not work with static export — use `npm run preview`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run build` and deploys the `out/` directory to GitHub Pages via the Actions Pages deployment API.

**One-time setup required:** In the repo's Settings → Pages, set the Source to **"GitHub Actions"** (not "Deploy from a branch"), and set the custom domain to `lyranova.com.au`.
