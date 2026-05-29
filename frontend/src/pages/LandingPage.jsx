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
            "A strong build starts with the right hands and the right gear."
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

const workerDetails = {
  eyebrow: 'Find skilled workers',
  heading: 'Every trade, every skill level.',
  text: 'Search for masons, electricians, plumbers, carpenters, painters, tilers, landscapers, welders, and more.',
  photo:
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
  photoAlt: 'Construction workers on a building site',
}

function WorkersSection() {
  return (
    <section className="workers-shell" id="workers">
      <div className="workers-grid">
        <article className="quality-section">
          <div className="quality-section__media">
            <img
              src={workerDetails.photo}
              alt={workerDetails.photoAlt}
            />
          </div>

          <div className="quality-section__copy">
            <p className="eyebrow">{workerDetails.eyebrow}</p>
            <h2>{workerDetails.heading}</h2>
            <p>{workerDetails.text}</p>
            <a className="button button--large button--dark" href="#home">
              Learn more
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

const equipmentDetails = {
  eyebrow: 'Find equipment shops',
  heading: 'Tools, machinery, and supplies on demand.',
  text: 'Connect with equipment rental shops, material suppliers, and tool providers to keep the site moving.',
  photo:
    'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80',
  photoAlt: 'Heavy construction equipment and machinery',
}

function EquipmentSection() {
  return (
    <section className="equipment-shell" id="equipment">
      <div className="equipment-grid">
        <article className="quality-section">
          <div className="quality-section__media">
            <img
              src={equipmentDetails.photo}
              alt={equipmentDetails.photoAlt}
            />
          </div>

          <div className="quality-section__copy">
            <p className="eyebrow">{equipmentDetails.eyebrow}</p>
            <h2>{equipmentDetails.heading}</h2>
            <p>{equipmentDetails.text}</p>
            <a className="button button--large button--dark" href="#home">
              Learn more
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

function LandingPage() {
  return (
    <main className="landing-page">
      <HeroSection />
      <WorkersSection />
      <EquipmentSection />
    </main>
  )
}

export default LandingPage
