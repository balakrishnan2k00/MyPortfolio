import { useEffect, useState } from 'react'
import { ArrowUpRight, FolderKanban, X } from 'lucide-react'
import { projects } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section className="section" aria-labelledby="projects-heading">
      <SectionHeading
        id="projects"
        title="Projects"
        subtitle="Selected delivery across regulatory reporting, security remediation, and automation."
      />

      <div className="project-filters" role="tablist" aria-label="Filter projects by domain">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`project-filter-btn ${filter === cat ? 'project-filter-btn--active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project, i) => (
          <Reveal key={project.name} delay={i * 70}>
            <article className="glass-panel project-card">
              <div className="project-head">
                <FolderKanban size={20} aria-hidden="true" />
                <div className="project-head-copy">
                  <h3>{project.name}</h3>
                  <p className="project-period">
                    {project.category} · {project.period}
                  </p>
                </div>
                <button
                  type="button"
                  className="project-inspect-btn"
                  aria-label={`View details for ${project.name}`}
                  onClick={() => setSelected(project)}
                >
                  <span>Details</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
              <p className="project-desc">{project.description}</p>
              <ul>
                {project.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="project-tech" aria-label="Technologies">
                {project.tech.join(' · ')}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {selected ? (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div
            className="project-modal glass-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="project-modal-head">
              <div>
                <p className="project-modal-meta">
                  {selected.category} · {selected.period}
                </p>
                <h3 id="project-modal-title">{selected.name}</h3>
              </div>
              <button
                type="button"
                className="project-modal-close"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <X size={20} />
              </button>
            </div>
            <p className="project-desc">{selected.description}</p>
            <ul className="project-modal-list">
              {selected.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="project-modal-footer">
              <span className="project-modal-tech-label">Stack</span>
              <p className="project-tech">{selected.tech.join(' · ')}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
