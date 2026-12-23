import { PAGE_BY_ID, SITE } from '../data/site'

// Wraps the person's name in a span so CSS can keep it on one line.
function withNameSpan(text) {
  const start = text.indexOf(SITE.name)
  if (start === -1) return text

  return (
    <>
      {text.slice(0, start)}
      <span className="title-name">{SITE.name}</span>
      {text.slice(start + SITE.name.length)}
    </>
  )
}

export function PageHeading({ id }) {
  const { eyebrow, heading, intro } = PAGE_BY_ID[id]

  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{withNameSpan(heading)}</h1>
      {intro && <p className="page-intro">{intro}</p>}
    </>
  )
}

export default function PageSection({ id, className = '', children }) {
  return (
    <section className={className ? `section ${className}` : 'section'}>
      <div className="section-heading">
        <PageHeading id={id} />
      </div>
      {children}
    </section>
  )
}
