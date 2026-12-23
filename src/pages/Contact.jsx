import Button from '../components/Button'
import { PageHeading } from '../components/PageSection'
import { MAILTO, SITE, social } from '../data/site'

const PROFILE_LINKS = social.filter(
  ({ label, url }) => url && ['LinkedIn', 'GitHub'].includes(label),
)

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-content">
        <PageHeading id="contact" />
        <a className="contact-email" href={MAILTO}>{SITE.email}</a>

        <div className="contact-actions">
          <Button href={MAILTO} icon="email">Send me an email</Button>
          {PROFILE_LINKS.map(({ label, url }) => (
            <Button
              key={label}
              variant="secondary"
              href={url}
              icon={label.toLowerCase()}
              external
              rel="me noopener noreferrer"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
