import { learningNext, skillGroups } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">What I work with right now</h2>
          <p className="section-subtitle">
            Technologies and habits I actively use in my projects today — built
            to grow as I add more tools to my stack.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-group-card">
              <div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>

              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="roadmap-banner">
          <div>
            <h3 className="roadmap-title">Next on my learning roadmap</h3>
            <p className="roadmap-sub">
              Skills I plan to explore and add to this portfolio next.
            </p>
          </div>
          <div className="roadmap-chips">
            {learningNext.map((item) => (
              <span key={item} className="roadmap-chip">
                + {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
