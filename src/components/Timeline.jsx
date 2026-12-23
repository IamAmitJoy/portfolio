import { ExternalLink } from './Links'

const logoSrc = (key) => `/assets/institutions/${key}.png`
const LOGO_DIMENSIONS = {
  bup: [176, 198],
  bnmpc: [500, 500],
  ddesk: [900, 900],
  ideal: [400, 400],
  istt: [443, 451],
}

function TimelineItem({ item }) {
  const title = item.degree ?? item.role
  const visitLabel = `Visit ${item.name} website`
  const [logoWidth, logoHeight] = LOGO_DIMENSIONS[item.logo] ?? [400, 400]
  const nameLink = (
    <ExternalLink
      className="institution-name-link"
      href={item.website}
      title={visitLabel}
    >
      {item.name}
      <span aria-hidden="true">↗</span>
    </ExternalLink>
  )

  return (
    <article className="timeline-item institution-item">
      <span className="timeline-dot" />
      <ExternalLink className="institution-logo-link" href={item.website} tabIndex={-1} aria-hidden="true">
        <img
          className="institution-logo"
          src={logoSrc(item.logo)}
          alt=""
          width={logoWidth}
          height={logoHeight}
          loading="lazy"
        />
      </ExternalLink>
      <div className="institution-content">
        <p className="timeline-period">{item.period}</p>
        {title && <h2>{title}</h2>}
        <h3>{nameLink}</h3>
        <p className="institution-details">{item.details}</p>
        {item.highlights?.length > 0 && (
          <ul className="timeline-highlights">
            {item.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <TimelineItem key={item.degree ?? item.role ?? item.name} item={item} />
      ))}
    </div>
  )
}
