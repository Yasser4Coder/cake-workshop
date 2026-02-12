import { useState, useEffect } from 'react'

const SPOTLIGHT_IMAGES = [
  { src: '/assets/img/recently-img%202.png', alt: 'Chocolate fruit cake workshop' },
  { src: '/assets/img/recently-img%203.png', alt: 'Chocolate cake decorating workshop' },
]

const WORKSHOP_INCLUDES = [
  'Sponge cake basics — theory and pro tips.',
  'Smooth cream coating and finishing techniques.',
  'Live mini cake decoration demo.',
  'All ingredients and materials provided.',
]

const AUTO_SWIPE_MS = 4500
const INCLUDES_PREVIEW_COUNT = 2

export default function Recently() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [includesExpanded, setIncludesExpanded] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % SPOTLIGHT_IMAGES.length)
    }, AUTO_SWIPE_MS)
    return () => clearInterval(id)
  }, [])

  const showToggle = WORKSHOP_INCLUDES.length > INCLUDES_PREVIEW_COUNT
  const visibleIncludes = includesExpanded ? WORKSHOP_INCLUDES : WORKSHOP_INCLUDES.slice(0, INCLUDES_PREVIEW_COUNT)

  return (
    <section className="recently section" id="featured">
      <div className="recently_container container grid">
        <div className="recently_data">
          <span className="section_subtitle">Spotlight</span>
          <h2 className="section_title recently_title-main">
            The Sweetest Sunday
            <img src="/assets/img/berries.png" alt="" />
          </h2>
          <p className="recently_workshop-tagline">Chocolate cake decorating workshop</p>
          <p className="recently_workshop-host">Hosted by Aridj</p>

          <div className="recently_meta">
            <span className="recently_meta-item">
              <i className="ri-calendar-line" aria-hidden />
              Feb 15, 2026
            </span>
            <span className="recently_meta-item">
              <i className="ri-time-line" aria-hidden />
              2:40pm – 4:10pm
            </span>
            <span className="recently_meta-item">
              <i className="ri-map-pin-line" aria-hidden />
              Class B210
            </span>
          </div>

          <div className="recently_includes">
            <h3 className="recently_includes-title">What&apos;s included</h3>
            <ul className="recently_includes-list">
              {visibleIncludes.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
            {showToggle && (
              <button
                type="button"
                className="recently_includes-toggle"
                onClick={() => setIncludesExpanded((e) => !e)}
                aria-expanded={includesExpanded}
              >
                {includesExpanded ? 'Show less' : 'Show more'}
                <i className={includesExpanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} />
              </button>
            )}
          </div>

          <a href="#register" className="button recently_cta">
            Limited spots — register now <i className="ri-arrow-right-line" />
          </a>

          <img src="/assets/img/strawberry.png" alt="" className="recently_data-img-1" />
          <img src="/assets/img/strawberry.png" alt="" className="recently_data-img-2" />
        </div>

        <div className="recently_carousel">
          {SPOTLIGHT_IMAGES.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className={`recently_img recently_carousel-img ${i === activeIndex ? 'recently_carousel-img--active' : ''}`}
            />
          ))}
          <div className="recently_carousel-dots">
            {SPOTLIGHT_IMAGES.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`recently_carousel-dot ${i === activeIndex ? 'recently_carousel-dot--active' : ''}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
      <img src="/assets/img/leaf-branch-2.png" alt="" className="recently_leaf-1" />
      <img src="/assets/img/leaf-branch-3.png" alt="" className="recently_leaf-2" />
    </section>
  )
}
