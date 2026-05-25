import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({
  title,
  description,
  tags = [],
  href,
  accentColor = '#c4622d',
  bgColor = '#fdf0e6',
  year,
  role,
  isComingSoon = false,
}) {
  return (
    <article
      className="project-card"
      style={{ '--card-accent': accentColor, '--card-bg': bgColor }}
    >
      <div className="project-card__visual" aria-hidden="true">
        <div className="project-card__glow" />
        <span className="project-card__watermark">{title}</span>
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__year">{year}</span>
          <span className="project-card__role">{role}</span>
        </div>

        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>

        <ul className="project-card__tags" aria-label="Project disciplines">
          {tags.map((tag) => (
            <li key={tag}>
              <span className="tag" style={{ '--color-accent': accentColor, '--color-accent-light': `${accentColor}22` }}>
                {tag}
              </span>
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          {isComingSoon ? (
            <span className="project-card__soon">Coming soon</span>
          ) : (
            <Link
              to={href}
              className="project-card__link"
              aria-label={`View ${title} case study`}
            >
              View case study
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" focusable="false">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
