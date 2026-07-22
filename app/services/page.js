import { Check, Briefcase } from 'lucide-react'
import ProcessSteps from '@/components/ProcessSteps'
import CtaBand from '@/components/CtaBand'
import { metadata, ENGAGEMENT_MODELS, SERVICE_PRODUCTS } from './page-content'

export { metadata }

const TOTAL = String(SERVICE_PRODUCTS.length).padStart(2, '0')
const num = (i) => String(i + 1).padStart(2, '0')

function ServiceProduct({ index, icon, id, title, painPoint, deliverables, engagement, forWho }) {
  return (
    <article id={`svc-${id}`} className="nb-card nb-card--ruled lx-product">
      <div className="lx-product__main">
        <div className="lx-product__top">
          <span className="nb-icon-badge nb-icon-badge--lg" aria-hidden="true">{icon}</span>
          <div className="lx-product__heading">
            <span className="lx-index">{num(index)} / {TOTAL}</span>
            <h2 className="lx-product__title">{title}</h2>
          </div>
        </div>
        <p className="lx-body-strong">{painPoint}</p>
        <span className="nb-badge nb-badge--accent nb-badge--icon">
          <Briefcase size={12} aria-hidden="true" />
          {engagement}
        </span>
        <div className="lx-product__fit">
          <span className="lx-label">Good fit</span>
          <p className="lx-body">{forWho}</p>
        </div>
      </div>
      <div className="lx-product__incl">
        <span className="lx-label">What’s included</span>
        <ul className="lx-checks">
          {deliverables.map((d) => (
            <li key={d}>
              <Check size={16} aria-hidden="true" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function ServicesPage() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="lx-pagehead lx-bp-light">
        <div className="lx-glow" />
        <div className="lx-wrap">
          <div className="lx-pagehead__inner">
            <span className="nb-eyebrow">Services</span>
            <h1 className="lx-display">Freelance services, scoped to fit.</h1>
            <p className="lx-lead">
              Seven services covering the full stack, mobile, cloud, and generative AI. Fixed-price for well-defined projects, hourly for ongoing work, or a fractional lead for teams that need senior oversight without a full-time hire.
            </p>
            <div className="lx-meta-row">
              <span className="lx-label">Engagement</span>
              {ENGAGEMENT_MODELS.map((model) => (
                <span key={model} className="nb-badge nb-badge--accent">{model}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── JUMP LINKS ── */}
      <section className="lx-bg-card lx-rule-top lx-jumpbar">
        <div className="lx-wrap">
          <nav className="lx-jump" aria-label="Jump to a service">
            {SERVICE_PRODUCTS.map(({ id, title }, i) => (
              <a key={id} href={`#svc-${id}`}>
                <span>{num(i)}</span>
                {title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="lx-section lx-section--tight-top">
        <div className="lx-wrap">
          <div className="lx-products">
            {SERVICE_PRODUCTS.map((service, i) => (
              <ServiceProduct key={service.id} index={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />
      <CtaBand flushTop />
    </>
  )
}
