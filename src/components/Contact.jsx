import { useState } from 'react'
import { profile } from '../data/portfolioData'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return
    }
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-subtitle">
            Interested in collaborating, offering an internship, or talking
            about frontend development? Reach out anytime.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div>
                <span className="contact-card-label">GitHub</span>
                <span className="contact-card-value">@OsamaShousha</span>
              </div>
              <span aria-hidden="true">&rarr;</span>
            </a>

            {profile.emails.map((email, index) => (
              <a key={email} href={`mailto:${email}`} className="contact-card">
                <div>
                  <span className="contact-card-label">
                    {index === 0 ? 'Email' : 'Alternative Email'}
                  </span>
                  <span className="contact-card-value">{email}</span>
                </div>
                <span aria-hidden="true">&rarr;</span>
              </a>
            ))}

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div>
                  <span className="contact-card-label">LinkedIn</span>
                  <span className="contact-card-value">Connect on LinkedIn</span>
                </div>
                <span aria-hidden="true">&rarr;</span>
              </a>
            )}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Say hello or tell me about an opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {submitted && (
              <div className="form-feedback" role="status">
                Thanks for your message! (Connect Formspree or EmailJS later to
                deliver messages straight to your inbox.)
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
