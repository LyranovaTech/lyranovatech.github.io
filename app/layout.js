import '../css/design-system.css'
import '../css/components.css'
import '../css/layout.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { SITE_URL, SITE_NAME, SITE_TAGLINE } from '@/lib/site'

const DEFAULT_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`
const DEFAULT_DESCRIPTION =
  'Independent solution architect and full-stack engineer. 20+ years building production software across .NET, React/Angular, Flutter mobile, and AWS/Azure cloud — available for fixed-price projects, hourly engagements, and fractional technical leadership.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s — ${SITE_NAME}`,
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: '/',
  },
  twitter: {
    card: 'summary',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <body>
        <div className="lx-page">
          <a href="#main" className="lx-skip">Skip to content</a>
          <div className="lx-sticky">
            <Nav />
          </div>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
