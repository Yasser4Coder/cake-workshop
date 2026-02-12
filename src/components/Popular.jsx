const workshops = [
  {
    img: 'popular-img1.png',
    name: 'The Sweetest Sunday',
    description: 'Feb 15, 2026 · 2:40pm – 4:10pm · Class B210',
    date: 'Feb 15, 2026',
    slug: 'sweetest-sunday',
  },
]

export default function Popular() {
  const handleRegister = (slug) => {
    // Scroll to registration / or open form; for now just #register
    window.location.hash = 'register'
  }

  return (
    <section className="popular section" id="workshops">
      <span className="section_subtitle">Hands-On Sessions</span>
      <h2 className="section_title">Upcoming Workshops</h2>

      <div className={`popular_container container grid${workshops.length === 1 ? ' popular_container--single' : ''}`}>
        {workshops.map((workshop) => (
          <article key={workshop.slug} className="popular_card">
            <img
              src={`/assets/img/${workshop.img}`}
              alt={workshop.name}
              className="popular_img"
            />
            <h3 className="popular_name">{workshop.name}</h3>
            <span className="popular_description">{workshop.description}</span>
            <span className="popular_price">{workshop.date}</span>
            <button
              type="button"
              className="popular_button"
              aria-label={`Register for ${workshop.name}`}
              onClick={() => handleRegister(workshop.slug)}
            >
              <i className="ri-user-add-line" />
            </button>
          </article>
        ))}
      </div>
      <a href="#register" className="button popular_more">
        See Featured Workshop <i className="ri-arrow-right-line" />
      </a>
    </section>
  )
}
