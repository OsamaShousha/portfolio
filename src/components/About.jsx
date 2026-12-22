import { profile } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">
            Focused on clean code and steady growth
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {profile.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="highlights-grid">
            {profile.highlights.map((item) => (
              <div key={item.label} className="highlight-card">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
