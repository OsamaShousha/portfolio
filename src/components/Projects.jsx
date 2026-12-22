import { useState } from 'react'
import { projects } from '../data/portfolioData'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', ...new Set(projects.map((p) => p.category))]

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-toolbar">
          <div className="section-header">
            <span className="eyebrow">Projects</span>
            <h2 className="section-title">Selected work</h2>
            <p className="section-subtitle">
              Real React and web projects I&apos;ve built individually and in
              Scrum teams.
            </p>
          </div>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                className={`filter-tab ${
                  activeFilter === category ? 'active' : ''
                }`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div
                className={`project-banner accent-${project.accent}`}
                aria-hidden="true"
              />
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-desc">{project.shortDesc}</p>

                <ul className="project-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="tech-tags">
                  {project.tech.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      GitHub &rarr;
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      Live Demo &rarr;
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
