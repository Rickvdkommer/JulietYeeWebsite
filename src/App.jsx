import './App.css'

function App() {
  return (
    <div className="ink-wash-site">
      {/*
        Background: exported directly from .pen file as a single image.
        This is the full ink wash atmosphere (mountains, mist, moon, pine trees).
        Total design height: 4654px at 1440px width.
      */}
      <img
        className="ink-wash-bg"
        src="/images/ink-wash-bg.png"
        alt=""
        aria-hidden="true"
      />

      {/* Paper grain texture overlay — exported from .pen */}
      <div
        className="paper-grain"
        style={{ backgroundImage: 'url(/images/paper-grain.png)' }}
        aria-hidden="true"
      />

      {/* Content Layer */}
      <div className="content-layer">
        {/* ─── Navigation ─── */}
        <nav className="nav-bar">
          <div className="logo">
            <span className="logo-text">JULIET EMMA</span>
            <span className="logo-dot">.</span>
          </div>
          <div className="nav-divider" />
          <a href="#services" className="explore-btn">EXPLORE</a>
        </nav>

        {/* ─── Hero Section (0–950px) ─── */}
        <section className="hero-section">
          <h1 className="main-title">JULIET EMMA.</h1>
          <div className="center-divider" />
          <p className="hookline">
            Strategic Fashion Brand &amp; Marketing Consultant.
          </p>
          <img
            className="red-seal"
            src="/images/red-seal.png"
            alt=""
            aria-hidden="true"
          />
        </section>

        {/* ─── About + Philosophy (950–2350px) ─── */}
        <section className="about-philosophy-section">
          <div className="about-area">
            <div className="portrait-container">
              <img
                className="ink-loop-accent"
                src="/images/ink-loop-accent.png"
                alt=""
                aria-hidden="true"
              />
              <img
                className="portrait-blob"
                src="/images/portrait-blob.png"
                alt="Juliet Emma"
              />
            </div>

            <div className="about-content">
              <div className="section-title">
                <h2>About</h2>
                <span className="title-dot">.</span>
              </div>
              <div className="section-divider" style={{ width: 60 }} />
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
            <img
              className="sage-bloom"
              src="/images/sage-bloom.png"
              alt=""
              aria-hidden="true"
            />
            <div className="philosophy-content">
              <div className="section-title">
                <h2>Philosophy</h2>
                <span className="title-dot">.</span>
              </div>
              <div className="section-divider" style={{ width: 50 }} />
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

        {/* ─── Services (2350–3327px) ─── */}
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
                <img src="/images/generated-1773723286532.png" alt="Roots" />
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
                  <li><span className="dash">—</span> Brand positioning &amp; identity</li>
                  <li><span className="dash">—</span> Visual language &amp; design system</li>
                  <li><span className="dash">—</span> Brand voice &amp; messaging</li>
                  <li><span className="dash">—</span> Market &amp; competitor research</li>
                </ul>
                <button className="cta-btn primary">EXPLORE ROOTS</button>
              </div>
            </article>

            <article className="service-card">
              <div className="card-image">
                <img src="/images/generated-1773723308861.png" alt="Growth" />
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
                  <li><span className="dash">—</span> Everything in Roots</li>
                  <li><span className="dash">—</span> Marketing strategy &amp; planning</li>
                  <li><span className="dash">—</span> Campaign development</li>
                  <li><span className="dash">—</span> Social media direction</li>
                  <li><span className="dash">—</span> Content strategy &amp; editorial</li>
                  <li><span className="dash">—</span> Performance analytics</li>
                </ul>
                <button className="cta-btn primary">EXPLORE GROWTH</button>
              </div>
            </article>

            <article className="service-card">
              <div className="card-image">
                <img src="/images/generated-1773723339358.png" alt="Canopy" />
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
                  <li><span className="dash">—</span> Everything in Growth</li>
                  <li><span className="dash">—</span> Art direction &amp; visual narrative</li>
                  <li><span className="dash">—</span> Photoshoots &amp; lookbooks</li>
                  <li><span className="dash">—</span> Campaign visual production</li>
                  <li><span className="dash">—</span> Ongoing brand guardianship</li>
                  <li><span className="dash">—</span> Seasonal collection direction</li>
                </ul>
                <button className="cta-btn primary">EXPLORE CANOPY</button>
              </div>
            </article>
          </div>
        </section>

        {/* ─── Transition + Footer (3120–4656px) ───
             Exported as a single image with gradient, birds, blooms,
             then content overlaid on top */}
        <section className="transition-footer-section">
          <img
            className="transition-footer-bg"
            src="/images/transition-footer.png"
            alt=""
            aria-hidden="true"
          />

          {/* Transition text overlay */}
          <p className="transition-quote">Follow the thread.</p>

          {/* Footer content overlaid on the exported bg */}
          <footer className="footer-overlay">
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
                <a
                  href="mailto:hello@julietemma.com"
                  className="cta-btn ghost-light"
                >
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
        </section>
      </div>
    </div>
  )
}

export default App
