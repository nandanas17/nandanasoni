import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import './Home.css'

const PROJECTS = [
  {
    id: 'alma',
    title: 'ALMA',
    description:
      'A mobile app and Apple Watch system designed to make healthy eating easy and affordable for residents of North Carolina food deserts.',
    tags: ['UX Research', 'Mobile Design', 'Wearable', 'Health Tech'],
    href: '/work/alma',
    accentColor: '#c4622d',
    bgColor: '#fdf0e6',
    year: '2024',
    role: 'Lead UX/UI Designer',
  },
  {
    id: 'placeholder',
    title: 'Next Project',
    description:
      'A new case study is currently in progress. Check back soon for more work.',
    tags: ['Product Design', 'UX Research'],
    href: '#',
    accentColor: '#3d6b4f',
    bgColor: '#e9f5ee',
    year: '2025',
    role: 'UX/UI Designer',
    isComingSoon: true,
  },
]

const SKILLS = [
  'UX Research', 'UI Design', 'Wireframing', 'Prototyping',
  'Brand Identity', 'Figma', 'Design Systems', 'A/B Testing',
]

export default function Home() {
  return (
    <>
      <Hero />

      {/* ── Work ── */}
      <section id="work" className="section home-work" aria-labelledby="work-heading">
        <div className="container">
          <header className="home-section-header">
            <p className="home-label">Selected work</p>
            <h2 id="work-heading" className="home-heading">
              Case studies &amp; projects
            </h2>
            <p className="home-subhead">
              UX/UI work grounded in real people, real problems,
              and measurable outcomes.
            </p>
          </header>

          <ul className="project-grid" role="list">
            {PROJECTS.map((project) => (
              <li key={project.id}>
                <ProjectCard {...project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="section home-about" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-grid">
            <div className="about-photo" aria-hidden="true">
              <span className="about-photo__initials">NP</span>
            </div>

            <div className="about-copy">
              <p className="home-label">About me</p>
              <h2 id="about-heading" className="home-heading">
                Designing with empathy,<br />building with care.
              </h2>
              <div className="about-bio">
                <p>
                  I'm a UX/UI and Product Designer passionate about creating
                  accessible, human-centered digital experiences. My process
                  starts with deep listening — to users, stakeholders, and
                  the data — before a single wireframe is drawn.
                </p>
                <p>
                  I've contributed to end-to-end product design across mobile,
                  wearable, and web platforms — from brand identity through
                  launch. I'm especially drawn to work with real social impact.
                </p>
              </div>
              <ul className="about-skills" aria-label="Skills and tools">
                {SKILLS.map((skill) => (
                  <li key={skill}><span className="tag">{skill}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="section home-contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-inner">
            <p className="home-label home-label--light">Let's connect</p>
            <h2 id="contact-heading" className="contact-heading">
              Have a project in mind?
            </h2>
            <p className="contact-body">
              I'm open to freelance projects and full-time opportunities.
              Let's talk about how I can bring your vision to life.
            </p>
            <a href="mailto:hello@namphon.com" className="btn btn--primary contact-cta">
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="site-footer" role="contentinfo">
        <div className="container footer-inner">
          <p className="footer-brand">Nam Phon</p>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Nam Phon. Designed &amp; built with care.
          </p>
          <nav aria-label="Social links">
            <ul className="footer-links" role="list">
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">Dribbble</a></li>
              <li><a href="mailto:hello@namphon.com">Email</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  )
}
