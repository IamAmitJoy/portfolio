import { SocialLinks } from './Links'
import { NAV_ITEMS, SITE } from '../data/site'

export default function Layout({ pageId, children }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="header">
        <a className="brand" href="/">
          <span>{SITE.shortName}</span>
        </a>

        <a href="#footer-nav" className="fallback-nav">Menu</a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded="false"
          aria-controls="main-nav"
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className="nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className={pageId === item.id ? 'active' : undefined}
              aria-current={pageId === item.id ? 'page' : undefined}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

      </header>

      <main id="main" className="page-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <nav id="footer-nav" aria-label="Footer navigation" className="footer-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              aria-current={pageId === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section className="footer-connect" aria-labelledby="footer-connect-title">
          <h2 id="footer-connect-title" className="sr-only">
            Connect with Amit Paul Joy
          </h2>
          <SocialLinks className="social-row footer-social" />
        </section>

        <p>
          © {new Date().getFullYear()} {SITE.shortName}. All rights reserved.
        </p>
      </footer>

    </>
  )
}