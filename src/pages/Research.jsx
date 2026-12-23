import { ExternalLink } from '../components/Links'
import PageSection from '../components/PageSection'
import { research } from '../data/site'

export default function Research() {
  return (
    <PageSection id="research" className="research-section">
      <div className="research-grid">
        {research.map((item) => (
          <article
            id={item.id}
            key={item.id}
            className="research-card"
          >
            <div className="research-meta">
              <div className="research-labels">
                <span className="research-badge">{item.type}</span>
                {item.status && <span className="research-status">{item.status}</span>}
              </div>
              <span className="research-date">{item.date}</span>
            </div>

            <h2 className="research-title">{item.title}</h2>
            <p className="research-org">
              {item.degree}
              <br />
              {item.institution}
            </p>

            <p className="research-summary">{item.summary}</p>

            <dl className="research-stats">
              {item.stats.map(({ value, label }) => (
                <div key={label}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>

            <ul className="research-highlights">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {item.note && <p className="research-note">{item.note}</p>}

            <p className="research-supervisor">
              <span>Supervisor</span> {item.supervisor}
            </p>

            <ul className="research-tags" aria-label="Technologies">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            {item.links.length > 0 && (
              <div className="research-links">
                {item.links.map(({ label, url }) => (
                  <ExternalLink key={label} className="button secondary" href={url}>
                    {label}
                  </ExternalLink>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </PageSection>
  )
}
