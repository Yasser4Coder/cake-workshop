import { useState, useEffect } from 'react'
import { submitRegistration, getRegistrationStatus } from '../api'

const WORKSHOP_INFO = {
  title: 'The Sweetest Sunday',
  date: 'Feb 15, 2026',
  time: '2:40pm – 4:10pm',
  place: 'Class B210',
}

const initialForm = {
  name: '',
  email: '',
  experience: '',
  goal: '',
  hearAbout: '',
  allergies: '',
  futureUpdates: false,
  notes: '',
}

const PLACES_LIMIT = 8

export default function WorkshopRegister() {
  const [form, setForm] = useState(initialForm)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [full, setFull] = useState(false)
  const [statusLoading, setStatusLoading] = useState(true)

  useEffect(() => {
    getRegistrationStatus()
      .then(({ full: isFull }) => setFull(isFull))
      .catch(() => setFull(false))
      .finally(() => setStatusLoading(false))
  }, [])

  const checkStatusAndShowForm = () => {
    setSubmitted(false)
    setStatusLoading(true)
    getRegistrationStatus()
      .then(({ full: isFull }) => setFull(isFull))
      .finally(() => setStatusLoading(false))
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }))
  }

  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true })
    setSubmitError('')
    if (!form.name.trim() || !form.email.trim()) return
    try {
      await submitRegistration(form)
      setSubmitted(true)
      setForm(initialForm)
      setTouched({})
    } catch (err) {
      if (err.message === 'Workshop is full') setFull(true)
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    }
  }

  const nameError = touched.name && !form.name.trim()
  const emailError = touched.email && !form.email.trim()

  if (statusLoading && !submitted && !full) {
    return (
      <section className="register section" id="register">
        <div className="register_container container">
          <p className="register_loading">Loading…</p>
        </div>
      </section>
    )
  }

  if (full) {
    return (
      <section className="register section" id="register">
        <div className="register_container container">
          <div className="register_full">
            <span className="register_full-icon"><i className="ri-user-unfollow-line" /></span>
            <h2 className="section_title">Workshop is full</h2>
            <p className="register_full-text">
              All {PLACES_LIMIT} places are taken. Registration is closed. If a spot opens up, we&apos;ll announce it.
            </p>
          </div>
        </div>
      </section>
    )
  }

  if (submitted) {
    return (
      <section className="register section" id="register">
        <div className="register_container container">
          <div className="register_success">
            <span className="register_success-icon">
              <i className="ri-checkbox-circle-fill" />
            </span>
            <h2 className="section_title register_success-title">You&apos;re registered!</h2>
            <p className="register_success-text">
              We&apos;ve received your registration for <strong>{WORKSHOP_INFO.title}</strong>.
              We&apos;ll send a confirmation to your email shortly.
            </p>
            <button
              type="button"
              className="button"
              onClick={checkStatusAndShowForm}
            >
              Register someone else <i className="ri-arrow-right-line" />
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="register section" id="register">
      <div className="register_container container">
        <span className="section_subtitle">Secure your spot</span>
        <h2 className="section_title">Register for the workshop</h2>

        <div className="register_workshop-info">
          <span className="register_workshop-name">{WORKSHOP_INFO.title}</span>
          <span className="register_workshop-meta">
            {WORKSHOP_INFO.date} · {WORKSHOP_INFO.time} · {WORKSHOP_INFO.place}
          </span>
        </div>

        <form className="register_form" onSubmit={handleSubmit} noValidate>
          <div className="register_field">
            <label htmlFor="register-name" className="register_label">
              Full name <span className="register_required">*</span>
            </label>
            <input
              id="register-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Your name"
              className={`register_input ${nameError ? 'register_input--error' : ''}`}
              autoComplete="name"
            />
            {nameError && (
              <span className="register_error">Please enter your name</span>
            )}
          </div>

          <div className="register_field">
            <label htmlFor="register-email" className="register_label">
              Email <span className="register_required">*</span>
            </label>
            <input
              id="register-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              className={`register_input ${emailError ? 'register_input--error' : ''}`}
              autoComplete="email"
            />
            {emailError && (
              <span className="register_error">Please enter a valid email</span>
            )}
          </div>

          <div className="register_field">
            <label htmlFor="register-experience" className="register_label">
              What&apos;s your baking experience?
            </label>
            <select
              id="register-experience"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              onBlur={handleBlur}
              className="register_input register_select"
            >
              <option value="">Select one</option>
              <option value="none">Complete beginner</option>
              <option value="some">Some home baking</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="register_field">
            <label htmlFor="register-goal" className="register_label">
              What&apos;s your main goal for this workshop?
            </label>
            <select
              id="register-goal"
              name="goal"
              value={form.goal}
              onChange={handleChange}
              onBlur={handleBlur}
              className="register_input register_select"
            >
              <option value="">Select one</option>
              <option value="fun">Have fun and meet people</option>
              <option value="basics">Learn the basics</option>
              <option value="improve">Improve my skills</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="register_field">
            <label htmlFor="register-hearAbout" className="register_label">
              How did you hear about this workshop?
            </label>
            <select
              id="register-hearAbout"
              name="hearAbout"
              value={form.hearAbout}
              onChange={handleChange}
              onBlur={handleBlur}
              className="register_input register_select"
            >
              <option value="">Select one</option>
              <option value="social">Social media</option>
              <option value="friend">Friend or family</option>
              <option value="search">Search / web</option>
              <option value="poster">Poster or flyer</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="register_field">
            <label htmlFor="register-allergies" className="register_label">
              Do you have any food allergies we should know about? <span className="register_optional">(optional)</span>
            </label>
            <input
              id="register-allergies"
              type="text"
              name="allergies"
              value={form.allergies}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. nuts, gluten, none"
              className="register_input"
            />
          </div>

          <div className="register_field register_field--checkbox">
            <label className="register_checkbox-label">
              <input
                type="checkbox"
                name="futureUpdates"
                checked={form.futureUpdates}
                onChange={handleChange}
                className="register_checkbox"
              />
              <span>I&apos;d like to receive news about future workshops</span>
            </label>
          </div>

          <div className="register_field">
            <label htmlFor="register-notes" className="register_label">Anything else you&apos;d like to tell us?</label>
            <textarea
              id="register-notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Questions, requests, or notes"
              className="register_textarea"
              rows={3}
            />
          </div>

          {submitError && <p className="register_error" style={{ marginTop: '0.5rem' }}>{submitError}</p>}
          <button type="submit" className="button register_submit">
            Submit registration <i className="ri-send-plane-line" />
          </button>
        </form>
      </div>
    </section>
  )
}
