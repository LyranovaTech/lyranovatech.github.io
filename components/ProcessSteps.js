import { PROCESS_STEPS } from '@/app/services/page-content'

// "How it works" section, shown on Home and Services.
export default function ProcessSteps() {
  return (
    <section className="lx-section lx-bg-card lx-rule-top">
      <div className="lx-wrap">
        <div className="lx-head">
          <span className="nb-eyebrow">How it works</span>
          <h2 className="lx-h2">From first message to delivered work.</h2>
        </div>
        <ol className="lx-steps">
          {PROCESS_STEPS.map(({ num, title, body }) => (
            <li key={title} className="lx-step">
              <span className="lx-index">{num}</span>
              <h3 className="lx-h4">{title}</h3>
              <p className="lx-body">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
