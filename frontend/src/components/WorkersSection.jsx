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

export default WorkersSection