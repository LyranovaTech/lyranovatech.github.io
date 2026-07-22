# Lyranova — Freelance Solution Architect & Full-Stack Engineer

Consulting site, published at [lyranova.com.au](https://lyranova.com.au).

Built with **Next.js 16** (App Router, static export), **React 19** and **lucide-react** icons, and deployed to GitHub Pages via GitHub Actions.

## Requirements

- Node.js 20.9 or later (CI uses Node 24)

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # check code
```

## Build

```bash
npm run build    # generates static site in out/
npm run preview  # serve out/ locally
```

## Project structure

```
app/             — Pages, layout, 404, favicon, robots.txt and sitemap.xml
  */page.js          — page markup
  */page-content.js  — page copy and metadata (edit text here)
components/      — Shared Nav and Footer
lib/site.js      — Site name, URL, contact email, page list, metadata helper
scripts/         — Build helpers
css/             — Design system, component and page-section styles
public/          — Static assets copied as-is: CNAME, fonts, logo icons
.github/
  workflows/
    deploy.yml   — CI/CD: build → deploy out/ to GitHub Pages
```

## Editing

- **Text on a page** — edit that page's `page-content.js` (contact page: `app/contact/ContactPage-content.js`).
- **Adding a page** — create `app/<name>/page.js`, then add it to `PAGES` in `lib/site.js` (nav and sitemap) and to the footer (`components/Footer.js`).
- **Site name, URL or contact email** — edit `lib/site.js`.

## Contact form

The contact form posts to [Formspree](https://formspree.io). The endpoint is set in `app/contact/ContactPage-content.js`.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow, which runs `npm run lint` and `npm run build` and publishes the `out/` directory to GitHub Pages.

**One-time repo setup** (Settings → Pages):

- Source → **GitHub Actions**
- Custom domain → `lyranova.com.au`
