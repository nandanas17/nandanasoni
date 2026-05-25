import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero__content">
          <p className="hero__availability">
            <span className="hero__status-dot" aria-hidden="true" />
            Available for new opportunities
          </p>

          <h1 id="hero-heading" className="hero__heading">
            Hi, I'm Nam.
          </h1>

          <p className="hero__tagline">
            A thoughtful UX/UI and Product Designer closing the gap
            between people and the things they use.
          </p>

          <div className="hero__actions">
            <a href="#work" className="btn btn--primary">View my work</a>
            <a href="#about" className="btn btn--outline">About me</a>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">scroll</span>
      </div>
    </section>
  )
}
