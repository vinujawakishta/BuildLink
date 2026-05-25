const constructionPhoto =
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80'

function HeroImage() {
  return (
    <figure className="photo-card photo-card--lead">
      <img
        src={constructionPhoto}
        alt="Wide construction site with cranes, tools, and workers"
      />
    </figure>
  )
}

function HeroSection() {
  return (
    <section className="hero-shell" id="home">
      <div className="hero-grid">
        <div className="hero-visual">
          <HeroImage />
        </div>

        <div className="hero-copy">
          <p className="eyebrow">BuildLink for job sites</p>
          <h1>Find the right workers and the right equipment.</h1>
          <p className="lede">
            BuildLink helps you connect with skilled workers and the equipment
            needed to keep construction work moving without delay.
          </p>

          <blockquote className="hero-quote">
            “A strong build starts with the right hands and the right gear.”
          </blockquote>

          <div className="hero-cta">
            <a className="button button--large" href="#workers">
              Get started
            </a>
            <p>
              Search workers, discover equipment, and keep your site supplied
              from one place.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection