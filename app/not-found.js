import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="lx-pagehead lx-bp-light lx-notfound">
      <div className="lx-glow" />
      <div className="lx-wrap">
        <div className="lx-pagehead__inner">
          <span className="lx-index">404</span>
          <h1 className="lx-display">This page doesn&apos;t exist.</h1>
          <p className="lx-lead">
            The URL may have changed or the page was removed. Head back to the home page.
          </p>
          <div className="lx-actions">
            <Link href="/" className="nb-btn nb-btn--accent nb-btn--lg">
              Back to home
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
