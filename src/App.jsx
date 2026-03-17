import './App.css'

function App() {
  return (
    <div className="ink-wash-site">
      {/* Background atmospheric elements */}
      <div className="background-layer">
        <div className="sky-wash" />
        <div className="moon-glow" />
        <div className="moon-core" />
        <div className="mist-band mist-1" />
        <div className="mist-band mist-2" />
        <div className="mountain mountain-far" />
        <div className="mountain mountain-mid" />
        <div className="mountain mountain-front" />
        <div className="mountain-range-back" />
        <div className="mountain-range-mid" />
        <div className="mountain-range-front" />
        <div className="mist-band-inline" />
        <div className="ink-transition" />
        <div className="water-wash-base" />
        <div className="paper-grain" />
      </div>

      {/* Content Layer */}
      <div className="content-layer">
        {/* Navigation */}
        <nav className="nav-bar">
          <div className="logo">
            <span className="logo-text">JULIET EMMA</span>
            <span className="logo-dot">.</span>
          </div>
          <div className="nav-divider" />
          <a href="#services" className="explore-btn">EXPLORE</a>
        </nav>

        {/* Hero Section */}
        <section className="hero-section">
          <h1 className="main-title">JULIET EMMA.</h1>
          <div className="center-divider" />
          <p className="hookline">
            Strategic Fashion Brand &amp; Marketing Consultant.
          </p>
          <div className="red-seal" aria-hidden="true">印</div>
        </section>

        {/* About + Philosophy */}
        <section className="about-philosophy-section">
          <div className="about-area">
            <div className="portrait-container">
              <div className="portrait-blob">
                <img
                  src="/images/portrait.jpeg"
                  alt="Juliet Emma"
                />
              </div>
            </div>

            <div className="about-content">
              <div className="section-title">
                <h2>About</h2>
                <span className="title-dot">.</span>
              </div>
              <div className="section-divider" />
              <p>
                Juliet Emma is a brand strategist and creative director with a
                deep passion for fashion. With over a decade of experience
                shaping the identities of emerging and established labels alike,
                she brings a rare blend of editorial sensibility and commercial
                acumen.
              </p>
              <div className="indent-1">
                <p>
                  Her approach is rooted in intention — every visual, every word,
                  every campaign is crafted to resonate authentically with the
                  audience it's meant to reach. She believes that great brands
                  aren't just seen; they're felt.
                </p>
              </div>
              <div className="indent-2">
                <p className="sage-text">
                  Based between New York and Paris, Juliet works with fashion
                  houses, independent designers, and lifestyle brands to elevate
                  their presence and tell stories that endure.
                </p>
              </div>
            </div>
          </div>

          <div className="vertical-accent-line" />

          <div className="philosophy-area">
            <div className="philosophy-content">
              <div className="section-title">
                <h2>Philosophy</h2>
                <span className="title-dot">.</span>
              </div>
              <div className="section-divider short" />
              <blockquote className="philosophy-quote">
                &ldquo;Rooted in nature, refined by craft.&rdquo;
              </blockquote>
              <p>
                Every brand has roots — a story that connects it to something
                deeper than commerce. I believe the most compelling brands are
                those that honour their origins while reaching toward something
                extraordinary.
              </p>
              <p>
                My approach is grounded in authenticity. Like the natural world,
                great brands grow organically — they don't force themselves into
                existence. They evolve with intention, patience, and an
                unwavering commitment to their true identity.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="services-section">
          <div className="services-header">
            <div className="section-title centered">
              <h2>Services</h2>
              <span className="title-dot">.</span>
            </div>
            <div className="section-divider centered" />
            <p className="services-subtitle">
              Strategic offerings for fashion brands ready to evolve.
            </p>
          </div>

          <div className="cards-container">
            <article className="service-card">
              <div className="card-image">
                <img
                  src="/images/generated-1773723286532.png"
                  alt="Roots package — ink wash landscape"
                />
              </div>
              <div className="card-content">
                <span className="tier-label">FOUNDATION</span>
                <div className="card-title">
                  <h3>Roots</h3>
                  <span className="title-dot">.</span>
                </div>
                <div className="card-divider" />
                <p className="tagline">Plant the seed.</p>
                <ul className="features">
                  <li>
                    <span className="dash">—</span> Brand positioning &amp;
                    identity
                  </li>
                  <li>
                    <span className="dash">—</span> Visual language &amp; design
                    system
                  </li>
                  <li>
                    <span className="dash">—</span> Brand voice &amp; messaging
                  </li>
                  <li>
                    <span className="dash">—</span> Market &amp; competitor
                    research
                  </li>
                </ul>
                <button className="cta-btn primary">EXPLORE ROOTS</button>
              </div>
            </article>

            <article className="service-card">
              <div className="card-image">
                <img
                  src="/images/generated-1773723308861.png"
                  alt="Growth package — ink wash bamboo"
                />
              </div>
              <div className="card-content">
                <span className="tier-label">SIGNATURE</span>
                <div className="card-title">
                  <h3>Growth</h3>
                  <span className="title-dot">.</span>
                </div>
                <div className="card-divider" />
                <p className="tagline">Cultivate momentum.</p>
                <ul className="features">
                  <li>
                    <span className="dash">—</span> Everything in Roots
                  </li>
                  <li>
                    <span className="dash">—</span> Marketing strategy &amp;
                    planning
                  </li>
                  <li>
                    <span className="dash">—</span> Campaign development
                  </li>
                  <li>
                    <span className="dash">—</span> Social media direction
                  </li>
                  <li>
                    <span className="dash">—</span> Content strategy &amp;
                    editorial
                  </li>
                  <li>
                    <span className="dash">—</span> Performance analytics
                  </li>
                </ul>
                <button className="cta-btn primary">EXPLORE GROWTH</button>
              </div>
            </article>

            <article className="service-card">
              <div className="card-image">
                <img
                  src="/images/generated-1773723339358.png"
                  alt="Canopy package — ink wash forest"
                />
              </div>
              <div className="card-content">
                <span className="tier-label">ATELIER</span>
                <div className="card-title">
                  <h3>Canopy</h3>
                  <span className="title-dot">.</span>
                </div>
                <div className="card-divider" />
                <p className="tagline">Full creative vision.</p>
                <ul className="features">
                  <li>
                    <span className="dash">—</span> Everything in Growth
                  </li>
                  <li>
                    <span className="dash">—</span> Art direction &amp; visual
                    narrative
                  </li>
                  <li>
                    <span className="dash">—</span> Photoshoots &amp; lookbooks
                  </li>
                  <li>
                    <span className="dash">—</span> Campaign visual production
                  </li>
                  <li>
                    <span className="dash">—</span> Ongoing brand guardianship
                  </li>
                  <li>
                    <span className="dash">—</span> Seasonal collection
                    direction
                  </li>
                </ul>
                <button className="cta-btn primary">EXPLORE CANOPY</button>
              </div>
            </article>
          </div>
        </section>

        {/* Transition + Footer */}
        <section className="transition-section">
          <div className="gradient-transition" />
          <p className="transition-quote">Follow the thread.</p>
        </section>

        <footer className="footer">
          <div className="footer-blooms" aria-hidden="true">
            <div className="footer-bloom bloom-1" />
            <div className="footer-bloom bloom-2" />
            <div className="footer-bloom bloom-3" />
          </div>

          <div className="footer-content">
            <div className="section-title centered">
              <h2 className="contact-title">Contact</h2>
              <span className="title-dot sage">.</span>
            </div>
            <div className="contact-divider" />
            <p className="contact-body">
              Ready to elevate your brand? Let&rsquo;s start a conversation.
            </p>
            <div className="button-row">
              <a href="mailto:hello@julietemma.com" className="cta-btn ghost-light">
                GET IN TOUCH
              </a>
              <button className="cta-btn ghost-sage">VIEW WORK</button>
            </div>
            <div className="contact-info">
              <span>hello@julietemma.com</span>
              <span className="separator">·</span>
              <span>Auckland, New Zealand</span>
              <span className="separator">·</span>
              <span>@julietemma</span>
            </div>
            <div className="footer-line" />
            <p className="copyright">
              © 2026 JULIET EMMA. All rights reserved.
            </p>
          </div>

          <span className="calligraphy-accent" aria-hidden="true">
            水墨
          </span>
        </footer>
      </div>
    </div>
  )
}

export default App
