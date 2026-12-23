import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="not-found-content">
        <p className="eyebrow">404</p>
        <h1 className="page-title">Page not found</h1>
        <p className="not-found-text">This page doesn&apos;t exist.</p>
        <div className="not-found-actions">
          <Button href="/" icon="arrow" iconPosition="end">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  )
}
