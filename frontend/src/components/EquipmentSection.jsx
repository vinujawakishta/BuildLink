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

export default EquipmentSection
