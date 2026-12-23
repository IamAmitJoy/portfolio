import { Fragment } from 'react'
import PageSection from '../components/PageSection'
import { MAILTO, SITE } from '../data/site'

const FACTS = [
  ['Name', SITE.name],
  ['AKA', SITE.shortName],
  ['Role', SITE.role],
  ['Location', SITE.location],
  ['Email', SITE.email],
]

const INLINE_LINKS = {
  '{skills}': { href: '/skills', label: 'skills' },
  '{hobbies}': { href: '/hobbies', label: 'hobbies' },
}

// Split once: at the first . ! or ? that is followed by a capital letter.
function splitLead(text) {
  const match = text.match(/^(.+?[.!?])\s+(?=[A-Z])([\s\S]*)$/)
  return match ? [match[1], match[2]] : [text, '']
}

function renderInlineLinks(text) {
  return text.split(/(\{skills\}|\{hobbies\})/).map((part, index) => {
    const link = INLINE_LINKS[part]
    return link ? (
      <a key={index} href={link.href}>
        {link.label}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  })
}

// First sentence stays large as a headline; the rest is set at a readable body size.
const [LEAD, REST] = splitLead(SITE.aboutLong || SITE.about)

export default function About() {
  return (
    <PageSection id="about">
      <div className="about-grid">
        <div>
          <p className="about-lead">{LEAD}</p>
          {REST && <p className="about-lead about-text">{REST}</p>}
          {SITE.aboutSkills && (
            <p className="about-lead about-text">
              {renderInlineLinks(SITE.aboutSkills)}
            </p>
          )}
        </div>
        <div className="info-card">
          {FACTS.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{label === 'Email' ? <a href={MAILTO}>{value}</a> : value}</strong>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  )
}