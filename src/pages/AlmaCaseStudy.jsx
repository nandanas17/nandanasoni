import { Link } from 'react-router-dom'
import './AlmaCaseStudy.css'

const PALETTE = [
  { label: 'Primary',    name: 'Harvest Sienna', hex: '#C4622D' },
  { label: 'Secondary',  name: 'Amber',          hex: '#E8A04F' },
  { label: 'Dark',       name: 'Dark Walnut',    hex: '#4A2511' },
  { label: 'Accent',     name: 'Forest Green',   hex: '#3D6B2C' },
  { label: 'Background', name: 'Warm Cream',     hex: '#FBF5E6' },
]

const STATS = [
  { number: '1.6M+', label: 'NC residents living in food deserts or food swamps' },
  { number: '3–4',   label: 'separate apps residents juggle to plan meals and track savings' },
  { number: '1',     label: 'unified ALMA experience replacing all of them' },
]

const ACCOMPLISHMENTS = [
  {
    num: '01',
    title: 'Agile UX Workflow',
    body: 'Led iterative design sprints incorporating user research, A/B testing, and rapid prototyping — aligning the team on user needs at every cycle.',
  },
  {
    num: '02',
    title: 'Component Library',
    body: 'Established a scalable, documented component library in Figma — enabling consistent design decisions and accelerating future iteration.',
  },
  {
    num: '03',
    title: 'Accessibility First',
    body: 'Designed to WCAG 2.1 AA standards — high-contrast color modes, scalable type, and screen-reader-compatible interaction flows throughout.',
  },
  {
    num: '04',
    title: 'Research-Driven Decisions',
    body: 'Grounded every design decision in qualitative user interviews and quantitative usability testing with both target personas.',
  },
]

export default function AlmaCaseStudy() {
  return (
    <article className="cs" aria-labelledby="cs-title">

      {/* ── Hero ── */}
      <section className="cs-hero">
        <div className="container cs-hero__inner">
          <div className="cs-hero__topbar">
            <Link to="/" className="cs-back">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" focusable="false">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back to work
            </Link>
            <span className="cs-hero__year">2024</span>
          </div>

          <h1 id="cs-title" className="cs-hero__title">
            <span className="cs-hero__eyebrow">Case Study</span>
            ALMA
          </h1>

          <p className="cs-hero__sub">
            A mobile app &amp; Apple Watch system making healthy, affordable
            eating accessible for North Carolina food desert residents.
          </p>

          <ul className="cs-hero__chips" aria-label="Project disciplines">
            {['Brand Identity', 'UX/UI Design', 'Wireframing', 'User Research', 'Mobile', 'Wearable'].map((c) => (
              <li key={c}><span className="tag cs-tag">{c}</span></li>
            ))}
          </ul>

          <div className="cs-hero__visual" aria-hidden="true">
            <div className="cs-blob cs-blob--1" />
            <div className="cs-blob cs-blob--2" />
            <div className="cs-blob cs-blob--3" />
          </div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="section cs-section" aria-labelledby="cs-overview">
        <div className="container cs-grid">
          <h2 id="cs-overview" className="cs-label">Overview</h2>
          <div className="cs-body">
            <p className="cs-lead">
              ALMA is a dual-platform product — a mobile app paired with an Apple
              Watch companion — designed to help residents of North Carolina food
              deserts eat healthy on a budget.
            </p>
            <p>
              The app tracks grocery coupons in real time, surfaces the nearest
              budget-friendly grocery stores, and suggests low-cost, nutrition-conscious
              recipes — all in one unified experience. By consolidating tools that
              residents previously juggled across 3–4 separate apps, ALMA reduces
              cognitive load and makes everyday healthy choices feel achievable,
              not exhausting.
            </p>
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="section cs-section cs-section--warm" aria-labelledby="cs-problem">
        <div className="container cs-grid">
          <h2 id="cs-problem" className="cs-label">The Problem</h2>
          <div className="cs-body">
            <p className="cs-lead">
              Over <strong>1.6 million people</strong> in North Carolina live in food
              deserts or food swamps — areas either lacking fresh food access or
              saturated with ultra-processed options.
            </p>

            <ul className="cs-stats" aria-label="Key statistics">
              {STATS.map(({ number, label }) => (
                <li key={number} className="cs-stat">
                  <span className="cs-stat__num">{number}</span>
                  <span className="cs-stat__label">{label}</span>
                </li>
              ))}
            </ul>

            <p>
              The core friction isn't access alone — it's <em>cognitive load</em>.
              Residents want to eat healthier. They face a maze of fragmented,
              inaccessible tools that make acting on that intention harder, not easier.
              ALMA's north star: one app that removes the maze entirely.
            </p>
          </div>
        </div>
      </section>

      {/* ── Personas ── */}
      <section className="section cs-section" aria-labelledby="cs-personas">
        <div className="container cs-grid">
          <h2 id="cs-personas" className="cs-label">Target Personas</h2>
          <div className="cs-body">
            <p className="cs-lead">
              Research surfaced two primary user archetypes with distinct
              but deeply overlapping needs.
            </p>

            <div className="persona-grid">

              <article className="persona" aria-label="Persona: Dave Smith">
                <header className="persona__header">
                  <div className="persona__avatar persona__avatar--dave" aria-hidden="true">DS</div>
                  <div>
                    <h3 className="persona__name">Dave Smith</h3>
                    <p className="persona__detail">48 &middot; Single father &middot; Columbus County</p>
                  </div>
                </header>
                <blockquote className="persona__quote">
                  "I want to feed my kids real food, but every cent counts.
                  I can't afford to spend time across five different apps."
                </blockquote>
                <div className="persona__needs">
                  <h4>Core needs</h4>
                  <ul>
                    <li>Affordable recipe suggestions compatible with a diabetic diet</li>
                    <li>Family-sized grocery lists with live budget tracking</li>
                    <li>Simple ingredient swaps — better nutrition without cost spikes</li>
                  </ul>
                </div>
              </article>

              <article className="persona" aria-label="Persona: Ashleigh Johnson">
                <header className="persona__header">
                  <div className="persona__avatar persona__avatar--ashleigh" aria-hidden="true">AJ</div>
                  <div>
                    <h3 className="persona__name">Ashleigh Johnson</h3>
                    <p className="persona__detail">20 &middot; College student &middot; Greensboro</p>
                  </div>
                </header>
                <blockquote className="persona__quote">
                  "I want to stay vegan on a student budget.
                  Finding quick, affordable recipes takes way too long."
                </blockquote>
                <div className="persona__needs">
                  <h4>Core needs</h4>
                  <ul>
                    <li>Quick discovery of budget-friendly vegan recipes</li>
                    <li>Saved meal collections for weekly prep planning</li>
                    <li>Nearby store comparisons for best per-item value</li>
                  </ul>
                </div>
              </article>

            </div>
          </div>
        </div>
      </section>

      {/* ── Design System ── */}
      <section className="section cs-section cs-section--dark" aria-labelledby="cs-design">
        <div className="container cs-grid">
          <h2 id="cs-design" className="cs-label cs-label--light">Design System</h2>
          <div className="cs-body">
            <p className="cs-lead cs-lead--light">
              The visual language is anchored on <em>abundance</em> — a Thanksgiving-inspired,
              autumnal palette communicating warmth, nourishment, and generosity.
            </p>
            <p className="cs-p--light">
              The intent: make users feel they <em>have enough</em>, not that they're
              managing scarcity. Every color, illustration, and typographic decision
              reinforces that emotional core.
            </p>

            <ul className="palette" aria-label="ALMA color palette">
              {PALETTE.map(({ label, name, hex }) => (
                <li key={hex} className="swatch">
                  <div
                    className="swatch__color"
                    style={{ background: hex }}
                    role="img"
                    aria-label={`${name}: ${hex}`}
                  />
                  <p className="swatch__role">{label}</p>
                  <p className="swatch__name">{name}</p>
                  <p className="swatch__hex">{hex}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Accomplishments ── */}
      <section className="section cs-section" aria-labelledby="cs-outcomes">
        <div className="container cs-grid">
          <h2 id="cs-outcomes" className="cs-label">Key Accomplishments</h2>
          <div className="cs-body">
            <ul className="outcomes-grid" aria-label="Project accomplishments">
              {ACCOMPLISHMENTS.map(({ num, title, body }) => (
                <li key={num} className="outcome">
                  <span className="outcome__num" aria-hidden="true">{num}</span>
                  <h3 className="outcome__title">{title}</h3>
                  <p className="outcome__body">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cs-cta" aria-labelledby="cs-cta-heading">
        <div className="container cs-cta__inner">
          <h2 id="cs-cta-heading" className="cs-cta__heading">Want to see more?</h2>
          <p className="cs-cta__body">
            Full process documentation and additional case studies are coming soon.
            In the meantime, let's connect.
          </p>
          <div className="cs-cta__actions">
            <Link to="/" className="btn cs-btn-ghost">&#8592; Back to work</Link>
            <a href="/#contact" className="btn cs-btn-white">Get in touch</a>
          </div>
        </div>
      </section>

    </article>
  )
}
