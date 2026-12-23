import Icon from './Icons'
import { MAILTO, social } from '../data/site'

export function ExternalLink({
  href,
  children,
  className = '',
  title,
  rel = 'noopener noreferrer',
  ...props
}) {
  if (!href) {
    return <span className={className}>{children}</span>
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={rel}
      className={className}
      title={title}
      {...props}
    >
      {children}
    </a>
  )
}

export function SocialLinks({ className = 'social-row' }) {
  return (
    <div className={className} role="group" aria-label="Social media links">
      {social.map(({ label, url }) => (
        <ExternalLink
          key={label}
          href={url}
          rel="me noopener noreferrer"
          aria-label={`${label} profile of Amit Paul Joy`}
          title={`${label} profile of Amit Paul Joy`}
        >
          <Icon name={label.toLowerCase()} />
          <span>{label}</span>
        </ExternalLink>
      ))}

      <a href={MAILTO} aria-label="Email Amit Paul Joy" title="Email Amit Paul Joy">
        <Icon name="email" />
        <span>Email</span>
      </a>
    </div>
  )
}