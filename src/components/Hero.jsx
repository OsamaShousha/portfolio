import { profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.status}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{profile.name}</span>.
            <br />
            {profile.role}.
          </h1>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              GitHub
            </a>
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="code-card" aria-label="Developer profile snippet">
          <div className="code-card-header">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="code-filename">developer.js</span>
          </div>
          <pre className="code-body">
            <code>
              <span className="tok-key">const</span>{' '}
              <span className="tok-var">developer</span> = {'{\n'}
              {'  '}
              <span className="tok-prop">name</span>:{' '}
              <span className="tok-str">&apos;{profile.name}&apos;</span>,{'\n'}
              {'  '}
              <span className="tok-prop">role</span>:{' '}
              <span className="tok-str">&apos;{profile.role}&apos;</span>,{'\n'}
              {'  '}
              <span className="tok-prop">stack</span>: [
              <span className="tok-str">&apos;React&apos;</span>,{' '}
              <span className="tok-str">&apos;JavaScript&apos;</span>,{' '}
              <span className="tok-str">&apos;HTML/CSS&apos;</span>],{'\n'}
              {'  '}
              <span className="tok-prop">workflow</span>: [
              <span className="tok-str">&apos;Vite&apos;</span>,{' '}
              <span className="tok-str">&apos;Git&apos;</span>,{' '}
              <span className="tok-str">&apos;Scrum&apos;</span>],{'\n'}
              {'  '}
              <span className="tok-prop">alwaysLearning</span>:{' '}
              <span className="tok-bool">true</span>,{'\n'}
              {'}'};
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
