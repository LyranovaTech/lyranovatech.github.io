// Site-wide constants shared by the layout, pages, nav, footer, sitemap and robots.

export const SITE_URL = 'https://lyranova.com.au'
export const SITE_NAME = 'Lyranova'
export const SITE_TAGLINE = 'Freelance Solution Architect & Full-Stack Engineer'
export const CONTACT_EMAIL = 'support@lyranova.com.au'
export const LOCATION = 'Sydney, Australia · Remote-friendly (AEST)'

// Pages shown in the nav and listed in the sitemap. Paths end in "/" to match
// `trailingSlash: true` in next.config.js.
export const PAGES = [
  { path: '/', label: 'Home', priority: 1.0 },
  { path: '/services/', label: 'Services', priority: 0.9 },
  { path: '/about/', label: 'About', priority: 0.8 },
  { path: '/contact/', label: 'Contact', priority: 0.9 },
]

// Next.js replaces (rather than merges) a parent's openGraph object, so every
// page builds its full Open Graph block through this helper.
export function pageMetadata({ title, description, ogTitle, ogDescription, path }) {
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: SITE_NAME,
      url: path,
      title: ogTitle ?? `${title} — ${SITE_NAME}`,
      description: ogDescription ?? description,
    },
  }
}
