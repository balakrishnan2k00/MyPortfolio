import { competencies, profile } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section className="section" aria-labelledby="about-title">
      <SectionHeading
        id="about"
        title="About"
        subtitle="4+ years delivering modernized full-stack systems, security remediation, and reporting automation."
      />

      <Reveal>
        <div className="about-grid">
          <article className="glass-panel about-card">
            <h3 id="about-title">Professional summary</h3>
            {profile.summary.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </article>

          <aside className="glass-panel about-aside">
            <img
              src="./images/bg.jpg"
              alt=""
              className="about-visual"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="about-competencies">
              <h3>Core competencies</h3>
              <ul className="competency-list">
                {competencies.map((item) => (
                  <li key={item.name} className="competency-item">
                    <span className="competency-label">{item.name}</span>
                    <div
                      className="competency-bar"
                      role="progressbar"
                      aria-label={item.name}
                      aria-valuenow={item.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span
                        className="competency-bar__fill"
                        style={{ '--bar-scale': item.level / 100 }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Reveal>
    </section>
  )
}
