import { Award, MapPin } from 'lucide-react'
import CtaBand from '@/components/CtaBand'
import { LOCATION, SITE_TAGLINE } from '@/lib/site'
import { metadata, DIFFERENTIATORS, CERTIFICATIONS, WORK_MODES } from './page-content'

export { metadata }

function FeatureCard({ icon, title, body }) {
  return (
    <div className="nb-card nb-card--ruled lx-feature">
      <span className="nb-icon-badge" aria-hidden="true">{icon}</span>
      <h3 className="lx-h4">{title}</h3>
      <p className="lx-body">{body}</p>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HEADER + CREDENTIALS ── */}
      <section className="lx-pagehead lx-bp-light">
        <div className="lx-glow" />
        <div className="lx-wrap">
          <div className="lx-pagehead__split">
            <div className="lx-pagehead__copy">
              <span className="nb-eyebrow">About</span>
              <h1 className="lx-display">Production software, built to last.</h1>
              <p className="lx-lead">
                An independent solution architect and full-stack engineer based in Sydney, helping startups and small businesses ship production-grade software without the overhead of a big agency.
              </p>
              <p className="lx-index lx-role">{SITE_TAGLINE}</p>
            </div>
            <aside className="lx-proof" aria-label="Credentials">
              <span className="lx-label">Certifications &amp; education</span>
              <ul className="lx-creds">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="lx-cred">
                    <span className="lx-cred__icon"><Award size={18} aria-hidden="true" /></span>
                    {cert}
                  </li>
                ))}
              </ul>
              <div className="lx-proof__foot lx-proof__foot--ruled">
                <span className="lx-footer__item">
                  <MapPin size={16} aria-hidden="true" />
                  {LOCATION}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── PROFILE ── */}
      <section className="lx-section lx-bg-card lx-rule-top">
        <div className="lx-wrap lx-split">
          <div className="lx-head">
            <span className="nb-eyebrow">Profile</span>
            <h2 className="lx-quote">The person who designs the solution is the person who builds it.</h2>
          </div>
          <div className="lx-narrative">
            <p>
              I have 20+ years building production software and leading engineering teams across fintech, adtech, and HR/payroll platforms — from early roles at global tech firms through to leading engineering at high-growth companies.
            </p>
            <p>
              I deliver end to end: architecture, hands-on development, and delivery management. I’m comfortable working directly with founders and stakeholders on fixed-price builds, ongoing hourly engagements, or fractional technical leadership.
            </p>
            <p>
              My core strengths are .NET Core and C# backend systems, React/Angular and Flutter front-ends, AWS/Azure cloud architecture, microservices and third-party API integrations, and turning distressed or legacy codebases into maintainable systems.
            </p>
            <p>
              <strong>You work directly with me.</strong> Not a project manager. Not a graduate consultant.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT I BRING ── */}
      <section className="lx-section lx-rule-top">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="nb-eyebrow">What I bring</span>
            <h2 className="lx-h2">Robust by habit, broad by experience.</h2>
          </div>
          <div className="lx-g2">
            {DIFFERENTIATORS.map((item) => <FeatureCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      {/* ── HOW I WORK ── */}
      <section className="lx-section lx-bg-subtle lx-rule-top">
        <div className="lx-wrap lx-split lx-split--center">
          <div className="lx-head lx-head--flush">
            <span className="nb-eyebrow">How I work</span>
            <h2 className="lx-h2">Hands-on delivery, scaled when you need it.</h2>
            <p className="lx-body-strong">
              For most engagements, I design and build the work myself — no account managers, no bench of junior developers billed at senior rates. For larger scoped projects I can bring in trusted collaborators, but I’m always the one accountable for delivery.
            </p>
          </div>
          <div className="lx-g2">
            {WORK_MODES.map((item) => <FeatureCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
