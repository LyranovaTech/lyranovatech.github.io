import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { CONTACT_EMAIL } from '@/lib/site'

// Closing "Have a project in mind?" band, shown on Home, Services and About.
// `flushTop` drops the top padding when it follows another white section.
export default function CtaBand({ flushTop = false }) {
  return (
    <section className={`lx-section lx-bg-card${flushTop ? ' lx-section--flush-top' : ''}`}>
      <div className="lx-wrap">
        <div className="lx-cta lx-bp-dark lx-inverse">
          <div className="lx-glow" />
          <div className="lx-cta__copy">
            <span className="nb-eyebrow nb-eyebrow--on-inverse">Start a project</span>
            <h2 className="lx-h2">Have a project in mind?</h2>
            <p className="lx-lead">
              Tell me about your project, constraints, and goal. No commitment required — I reply within one business day.
            </p>
          </div>
          <div className="lx-cta__actions">
            <Link href="/contact/" className="nb-btn nb-btn--accent nb-btn--lg">
              Get in touch
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="lx-link lx-link--inverse">
              <Mail size={16} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
