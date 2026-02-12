import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // placeholder
  }

  return (
    <section className="newsletter section" id="newsletter">
      <div className="newsletter_container container">
        <div className="newsletter_content grid">
          <img
            src="/assets/img/newsletter-img.png"
            alt="Workshop updates"
            className="newsletter_img"
          />
          <div className="newsletter_data">
            <span className="section_subtitle">Stay in the loop</span>
            <h2 className="section_title">
              Workshop Announcements <br />
              & Registration Opens
            </h2>
            <form className="newsletter_form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                className="newsletter_input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="button newsletter_button">
                Notify Me <i className="ri-send-plane-line" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
