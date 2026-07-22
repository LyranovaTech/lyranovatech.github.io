'use client'
import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { DISCUSS, FORMSPREE_ENDPOINT, CONTACT_INFO, SERVICE_OPTIONS } from './ContactPage-content'

const ERROR_TEXT = {
  name: 'Enter your full name.',
  email: 'Enter an email address in the format you@example.com.',
}

// Returns { field: message } for each required field that is empty or invalid.
function validate(form) {
  const errors = {}
  if (!form.elements.name.value.trim()) errors.name = ERROR_TEXT.name
  const email = form.elements.email
  if (!email.value.trim() || !email.checkValidity()) errors.email = ERROR_TEXT.email
  return errors
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="lx-field-error">
      <X size={14} aria-hidden="true" />
      {message}
    </p>
  )
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)
  const [errors, setErrors] = useState({})
  const successRef = useRef(null)

  // Move keyboard / screen-reader focus to the confirmation once it appears.
  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setError(false)

    const found = validate(form)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        setSubmitted(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  // Clear a field's error as soon as it is edited.
  function handleInput(e) {
    const { name } = e.target
    if (!errors[name]) return
    setErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  function handleReset() {
    setSubmitted(false)
    setErrors({})
  }

  const fieldClass = (name) => `nb-field${errors[name] ? ' lx-field--invalid' : ''}`

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="lx-pagehead lx-bp-light">
        <div className="lx-glow" />
        <div className="lx-wrap">
          <div className="lx-pagehead__inner">
            <span className="nb-eyebrow">Contact</span>
            <h1 className="lx-display lx-display--narrow">Tell me about your project.</h1>
            <p className="lx-lead">
              Send a note with what you’re building or fixing. My reply covers the right approach, the engagement model that fits, and a ballpark timeline and quote.
            </p>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section--tight-top lx-rule-top">
        <div className="lx-wrap">
          <div className="lx-contact">

            {/* ── FORM ── */}
            <div className="nb-card nb-card--ruled">
              {!submitted ? (
                <form onSubmit={handleSubmit} onInput={handleInput} className="lx-form" noValidate>
                  <div className="lx-form__head">
                    <h2 className="lx-h3 lx-form__title">Send me a note</h2>
                    <p className="lx-body">Fields marked <span className="lx-req">*</span> are required.</p>
                  </div>
                  <div className="lx-form-row">
                    <div className={fieldClass('name')}>
                      <label className="nb-label" htmlFor="name">
                        Full name <span className="lx-req" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="nb-input" id="name" name="name" type="text" autoComplete="name" placeholder="Jane Smith"
                        required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      <FieldError id="name-error" message={errors.name} />
                    </div>
                    <div className={fieldClass('email')}>
                      <label className="nb-label" htmlFor="email">
                        Email <span className="lx-req" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="nb-input" id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
                        required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      <FieldError id="email-error" message={errors.email} />
                    </div>
                  </div>
                  {/* Honeypot: hidden from people, filled in by spam bots; Formspree drops these */}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
                  <div className="nb-field">
                    <label className="nb-label" htmlFor="company">Company (optional)</label>
                    <input className="nb-input" id="company" name="company" type="text" autoComplete="organization" placeholder="Your business or project name" />
                  </div>
                  <div className="nb-field">
                    <label className="nb-label" htmlFor="service">Service you’re interested in</label>
                    <select className="nb-input" id="service" name="service" defaultValue="">
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="nb-field">
                    <label className="nb-label" htmlFor="message">Tell me about your project</label>
                    <textarea
                      className="nb-textarea"
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="I need a web app built, or I have a legacy system that needs modernising…"
                    />
                  </div>
                  {Object.keys(errors).length > 0 && (
                    <p className="lx-error" role="alert">
                      Please fix the highlighted {Object.keys(errors).length > 1 ? 'fields' : 'field'} before sending.
                    </p>
                  )}
                  {error && (
                    <p className="lx-error" role="alert">
                      Something went wrong sending your message. Please try again, or email me directly.
                    </p>
                  )}
                  <div className="lx-form-actions">
                    <span className="lx-body">I reply within one business day.</span>
                    <button type="submit" className="nb-btn nb-btn--accent nb-btn--lg" disabled={submitting}>
                      {submitting ? 'Sending…' : 'Send message'}
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="lx-success" role="status">
                  <span className="lx-success__icon">
                    <Check size={28} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <h2 className="lx-h3 lx-success__title" ref={successRef} tabIndex={-1}>
                    Thanks — message received.
                  </h2>
                  <p className="lx-body-strong">
                    Your note will be reviewed and answered within one business day.
                  </p>
                  <button type="button" className="nb-btn nb-btn--secondary" onClick={handleReset}>
                    Send another
                  </button>
                </div>
              )}
            </div>

            {/* ── ASIDE ── */}
            <div className="lx-aside">
              <div className="nb-card nb-card--ruled">
                <div className="lx-info">
                  {CONTACT_INFO.map(({ icon, label, value, href }) => (
                    <div key={label} className="lx-info__item">
                      <span className="nb-icon-badge nb-icon-badge--navy">{icon}</span>
                      <div>
                        <div className="lx-label">{label}</div>
                        {href ? (
                          <a href={href} className="lx-info__value">{value}</a>
                        ) : (
                          <div className="lx-info__value">{value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="nb-card nb-card--ruled">
                <div className="lx-aside__block">
                  <h2 className="lx-label">What I’ll cover in my reply</h2>
                  <ol className="lx-numbered">
                    {DISCUSS.map(({ title, body }, i) => (
                      <li key={title}>
                        <span className="lx-index">{String(i + 1).padStart(2, '0')}</span>
                        <div className="lx-numbered__text">
                          <h3 className="lx-h4">{title}</h3>
                          <p className="lx-body">{body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
