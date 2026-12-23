import { initials } from '../lib/tiles'

export default function TileLogo({ src, name, photo, icon }) {
  return (
    <span className={`skill-logo${photo ? ' is-photo' : ''}`} aria-hidden="true">
      {src ? (
        <img
          data-fallback={initials(name)}
          src={src}
          alt=""
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
        />
      ) : (
        icon ?? <span className="skill-logo-fallback">{initials(name)}</span>
      )}
    </span>
  )
}
