import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ProcessSteps from '@/components/ProcessSteps'
import CtaBand from '@/components/CtaBand'
import {
  metadata,
  ENGAGEMENT_MODELS,
  STATS,
  CORE_STACK,
  PAIN_POINTS,
  SERVICES,
  SERVICE_COUNT_WORD,
  WHY_ME,
  INDUSTRIES,
} from './page-content'

export { metadata }

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="lx-hero lx-bp-light">
        <div className="lx-glow" />
        <div className="lx-wrap">
          <div className="lx-hero__grid">
            <div className="lx-hero__copy">
              <span className="nb-eyebrow">Freelance Solution Architect &amp; Engineer</span>
              <h1 className="lx-display">
                Full-stack, cloud, and mobile —{' '}
                <span className="lx-accent-text">delivered by an independent engineer.</span>
              </h1>
              <p className="lx-lead">
                An independent solution architect and full-stack engineer with 20+ years of experience — delivering full-stack web and API development, mobile apps, cloud architecture and migration, generative AI development, and legacy system modernisation.
              </p>
              <ul className="lx-chips" aria-label="Engagement models">
                {ENGAGEMENT_MODELS.map((model) => (
                  <li key={model} className="nb-badge nb-badge--accent">{model}</li>
                ))}
              </ul>
              <div className="lx-actions">
                <Link href="/contact/" className="nb-btn nb-btn--accent nb-btn--lg">
                  Get in touch
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href="/services/" className="nb-btn nb-btn--secondary nb-btn--lg">
                  View services
                </Link>
              </div>
            </div>

            <aside className="lx-proof" aria-label="At a glance">
              <span className="lx-label">At a glance</span>
              <div className="lx-proof__stats">
                {STATS.map(({ value, suffix, label }) => (
                  <div key={label} className="nb-stat">
                    <div className="nb-stat__value">
                      {value}
                      {suffix && <span className="nb-stat__suffix">{suffix}</span>}
                    </div>
                    <div className="nb-stat__label">{label}</div>
                  </div>
                ))}
              </div>
              <div className="lx-proof__foot">
                <span className="lx-label">Core stack</span>
                <ul className="lx-chips">
                  {CORE_STACK.map((tech) => (
                    <li key={tech} className="nb-badge nb-badge--tech">{tech}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="lx-section lx-bg-card">
        <div className="lx-wrap lx-split">
          <div className="lx-head">
            <span className="nb-eyebrow">Sound familiar?</span>
            <h2 className="lx-h2">Common problems I get hired to solve.</h2>
            <p className="lx-body-strong">Senior, hands-on help — scoped to what the project actually needs.</p>
            <Link href="/services/" className="nb-btn nb-btn--secondary">
              How I can help
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ol className="lx-rows">
            {PAIN_POINTS.map(({ icon, title, body }) => (
              <li key={title} className="lx-row">
                <span className="nb-icon-badge nb-icon-badge--legacy" aria-hidden="true">{icon}</span>
                <div className="lx-row__text">
                  <h3 className="lx-h3">{title}</h3>
                  <p className="lx-body">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WHAT I DO ── */}
      <section className="lx-section lx-rule-top">
        <div className="lx-wrap">
          <div className="lx-head-row">
            <div className="lx-head">
              <span className="nb-eyebrow">What I do</span>
              <h2 className="lx-h2">Core services. Clear scope.</h2>
              <p className="lx-lead">
                Fixed-price projects, hourly engagements, or fractional leadership — scoped to what your project actually needs.
              </p>
            </div>
            <Link href="/services/" className="nb-btn nb-btn--secondary">
              View all services
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="lx-g4">
            {SERVICES.map(({ icon, id, title, outcome }) => (
              <Link key={title} href={`/services/#svc-${id}`} className="lx-tile-link">
                <div className="nb-card nb-card--interactive lx-tile">
                  <span className="nb-icon-badge" aria-hidden="true">{icon}</span>
                  <h3 className="lx-h4">{title}</h3>
                  <p className="lx-body">{outcome}</p>
                  <span className="lx-link" aria-hidden="true">
                    What’s included
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
            <div className="nb-card lx-tile lx-tile--cta">
              <span className="lx-label">Starting point</span>
              <h3 className="lx-h4">Not sure where to start?</h3>
              <p className="lx-body">I’ll recommend which of the {SERVICE_COUNT_WORD} services to kick off with, and why.</p>
              <Link href="/contact/" className="nb-btn nb-btn--accent nb-btn--sm">
                Get in touch
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ME + INDUSTRIES ── */}
      <section className="lx-section lx-bp-dark lx-inverse lx-relative">
        <div className="lx-glow" />
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="nb-eyebrow nb-eyebrow--on-inverse">Why work with me</span>
            <h2 className="lx-h2">Real experience. Direct delivery.</h2>
          </div>
          <div className="lx-g3">
            {WHY_ME.map(({ icon, title, body }, i) => (
              <div key={title} className="lx-reason">
                <span className="lx-reason__icon" aria-hidden="true">{icon}</span>
                <span className="lx-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="lx-h3">{title}</h3>
                <p className="lx-body">{body}</p>
              </div>
            ))}
          </div>

          <div className="lx-industries">
            <div className="lx-head-row">
              <div className="lx-head">
                <span className="lx-label">Industry experience</span>
                <h3 className="lx-h3">Four industries. Twenty years.</h3>
              </div>
              <Link href="/about/" className="lx-link lx-link--inverse">
                Full background
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="lx-g4">
              {INDUSTRIES.map(({ icon, title, body }) => (
                <div key={title} className="lx-industry">
                  <div className="lx-industry__head">
                    <span aria-hidden="true">{icon}</span>
                    <h4 className="lx-h4">{title}</h4>
                  </div>
                  <p className="lx-body">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand flushTop />
    </>
  )
}
