<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md

Static marketing site for **Lyranova** (lyranova.com.au), built with Next.js 16 App Router (static export), React 19, lucide-react, and plain CSS. JavaScript only — no TypeScript, no Tailwind. `CLAUDE.md` is a companion guide with a more detailed file-by-file breakdown.

## Commands

```bash
npm run dev      # localhost:3000
npm run lint     # ESLint (eslint-config-next/core-web-vitals); CI gate
npm run build    # static export to out/, then runs postbuild fix script
npm run preview  # npx serve@14 out — use this, `next start` does not work with static export
```

There are no tests. CI (`.github/workflows/deploy.yml`) runs `npm ci` → `npm run lint` → `npm run build` on push to `main` and deploys `out/` to GitHub Pages. Node 20.9+ required (CI uses 24).

## Static-export constraints

- `next.config.js`: `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`. No API routes, middleware, server actions, or dynamic routes without `generateStaticParams`.
- All internal `href`s must end in `/` (e.g. `/services/`) and should use `next/link`.
- `app/robots.js` and `app/sitemap.js` must keep `export const dynamic = 'force-static'` or the build fails.
- Build page metadata with `pageMetadata({ title, path, description })` from `lib/site.js`. Next replaces (not merges) parent `openGraph`, so don't hand-write partial `openGraph` objects.
- CSS lives in `css/` and is imported once in `app/layout.js`. Fonts are self-hosted woff2 under `public/fonts/`, referenced as absolute `/fonts/...` URLs. No Tailwind; use existing classes, not inline `style={{}}`.
- Only `components/Nav.js` and `app/contact/ContactPage.js` are `'use client'`. The contact form posts to Formspree; its endpoint lives in `app/contact/ContactPage-content.js`.

## Where to edit

- **Page copy/metadata** — `app/**/page-content.js` (contact page: `app/contact/ContactPage-content.js`).
- **Page markup** — `app/**/page.js`; root shell/fonts/global CSS in `app/layout.js`.
- **New page** — add `app/<name>/page.js` (metadata via `pageMetadata`), then add it to `PAGES` in `lib/site.js` (nav + sitemap) and link it from `components/Footer.js`.
- **Site URL, name, contact email** — `lib/site.js`.
- **Styles** — tokens in `css/design-system.css`, component classes in `css/components.css`, page layouts in `css/page-sections.css`.

## Conventions and gotchas

- UK English copy; in JSX use typographic apostrophes (`’`) or `&apos;`, not bare `'` (lint rejects unescaped entities).
- Decorative lucide icons need `aria-hidden="true"`. One `<h1>` per page (contact's is visually hidden with `nb-sr-only`). Lists use a stable value (often `title`) as React key, never the index.
- Next 16 has a Windows static-export bug that writes prefetch files into nested `__next.*` directories, breaking client navigation. `scripts/fix-windows-export.mjs` is wired as `postbuild` and moves them; it's a no-op on Linux/macOS. Don't remove it until Next fixes the bug, and don't preview an `out/` built without it.
- `.design-sync/` and `ds-src/` support syncing the design system to Claude Design; they are not part of the site build. Generated `ds-bundle/` is gitignored. See `.design-sync/NOTES.md` for the esbuild re-sync command.
- `out/` and `.next/` are build artifacts; never edit them directly.
