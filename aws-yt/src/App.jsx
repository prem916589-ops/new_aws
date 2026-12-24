
import { useState } from 'react'
import heroImage from './assets/hero.png'
import './App.css'

const tracks = [
  { number: '01', title: 'Cloud foundations', description: 'Build a practical mental model for regions, core services, pricing, and the shared responsibility model.', meta: 'Start here' },
  { number: '02', title: 'Build & deploy', description: 'Create and ship a small web application using compute, storage, networking, and identity together.', meta: 'Hands-on track' },
  { number: '03', title: 'Prepare for AWS', description: 'Turn concepts into exam-ready confidence through focused topics, practice, and guided revision.', meta: 'Certification prep' },
]

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h11M11 6l4 4-4 4" /></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Stackfield home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span>stackfield</span>
        </a>
        <button className="menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-cta" href="#products">Explore tracks <ArrowIcon /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Learn cloud, build with confidence</p>
            <h1>Make AWS feel <em>less like a maze.</em></h1>
            <p className="hero-lede">Clear, practical lessons for developers who want to understand the cloud, build real projects, and know what to learn next.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#products">Browse programs <ArrowIcon /></a>
              <a className="text-link" href="#about">How we teach <span aria-hidden="true">↘</span></a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Cloud architecture learning preview">
            <div className="visual-grid" aria-hidden="true" />
            <div className="course-window">
              <div className="window-bar">
                <div className="window-dots"><span /><span /><span /></div>
                <span>cloud-studio</span>
                <span className="window-progress">2 / 8</span>
              </div>
              <div className="course-body">
                <aside className="course-rail"><span className="rail-active">01</span><span>02</span><span>03</span><span>04</span></aside>
                <div className="course-content">
                  <p>CORE ARCHITECTURE</p>
                  <h2>Map the building blocks.</h2>
                  <div className="architecture">
                    <div className="arch-node"><span className="node-icon">⌂</span><small>Web app</small></div>
                    <div className="arch-line"><span /></div>
                    <div className="arch-node arch-node-main"><span className="node-icon">◇</span><small>Core service</small></div>
                    <div className="arch-line"><span /></div>
                    <div className="arch-node"><span className="node-icon">▦</span><small>Data layer</small></div>
                  </div>
                  <div className="lesson-progress"><span><i /></span><b>Lesson progress</b></div>
                </div>
              </div>
            </div>
            <div className="asset-badge"><img src={heroImage} alt="" /><span>Visual systems</span></div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span /> Our approach</p>
            <h2>Learning that keeps you moving.</h2>
          </div>
          <div className="approach-list">
            <article><span className="approach-number">A</span><h3>Concept before console</h3><p>Understand why a service exists before you click through it.</p></article>
            <article><span className="approach-number">B</span><h3>Build in the open</h3><p>Follow practical examples and turn explanations into working projects.</p></article>
            <article><span className="approach-number">C</span><h3>Always know the next step</h3><p>Move through a clear path instead of collecting disconnected tutorials.</p></article>
          </div>
        </section>

        <section className="products" id="products">
          <div className="products-heading">
            <div className="section-heading"><p className="eyebrow"><span /> Learning tracks</p><h2>Choose your route.</h2></div>
            <p>Structured paths for wherever you are—and wherever you want to build next.</p>
          </div>
          <div className="track-list">
            {tracks.map((track) => (
              <article className="track" key={track.number}>
                <span className="track-number">{track.number}</span>
                <div className="track-copy"><p>{track.meta}</p><h3>{track.title}</h3><span>{track.description}</span></div>
                <a href="#contact" aria-label={`Ask about ${track.title}`}><ArrowIcon /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-copy">
            <p className="eyebrow"><span /> Get in touch</p>
            <h2>Let’s find your next step.</h2>
            <p>Tell us what you’re learning and where you want to go. We’ll help point you toward a useful track.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <label>Name<input type="text" name="name" placeholder="Your name" required /></label>
              <label>Email<input type="email" name="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Message<textarea name="message" rows="4" placeholder="What would you like to learn?" required /></label>
            <div className="form-footer">
              <button className="button button-primary" type="submit">Send inquiry <ArrowIcon /></button>
              {submitted && <p className="form-confirmation" role="status">Thanks—your form is complete. This demo did not send a message.</p>}
            </div>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home" aria-label="Stackfield home"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span>stackfield</span></a>
        <p>Practical cloud learning for curious builders.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}
export default App