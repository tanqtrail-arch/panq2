import { Link } from 'react-router-dom'

export function PageHero({ eyebrow, title, description, ctaLabel, ctaTo = '/product-detail' }) {
  return (
    <section className="hero-card">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="muted">{description}</p>
      </div>
      <Link to={ctaTo} className="primary-btn">{ctaLabel}</Link>
    </section>
  )
}

export function Section({ title, action, children }) {
  return (
    <section className="section-card">
      <div className="section-header">
        <h3>{title}</h3>
        {action ? <span className="section-action">{action}</span> : null}
      </div>
      {children}
    </section>
  )
}

export function BreadCard({ name, subtitle, price, badge, stat }) {
  return (
    <article className="bread-card">
      <div className="bread-visual" aria-hidden="true">
        <div className="loaf loaf-large" />
        <div className="loaf loaf-small" />
      </div>
      <div className="bread-content">
        <div className="row-between">
          <div>
            <h4>{name}</h4>
            <p className="muted">{subtitle}</p>
          </div>
          {badge ? <span className="badge">{badge}</span> : null}
        </div>
        <div className="row-between compact-top">
          <strong>{price}</strong>
          {stat ? <span className="tiny-stat">{stat}</span> : null}
        </div>
      </div>
    </article>
  )
}

export function StatGrid({ items }) {
  return (
    <div className="stat-grid">
      {items.map((item) => (
        <div key={item.label} className="stat-tile">
          <p className="tiny-label">{item.label}</p>
          <strong>{item.value}</strong>
          <p className="muted small">{item.note}</p>
        </div>
      ))}
    </div>
  )
}

export function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={item.title} className="timeline-item">
          <div className="dot" />
          <div>
            <div className="row-between"><strong>{item.title}</strong><span className="tiny-label">{item.time}</span></div>
            <p className="muted small">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
