import { SITE_URL, PAGES } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap() {
  const lastModified = new Date()
  return PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }))
}
