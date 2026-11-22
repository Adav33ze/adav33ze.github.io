'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export type FeaturedProject = {
  slug: string
  title: string
  category: string
  location: string
  description?: string
  sheet: string
  alt: string
  image: { src: string; srcSet?: string; width?: number; height?: number }
}

const LEAD_SIZES = '(max-width: 1023px) calc(100vw - 48px), calc(100vw - 96px)'
const CARD_SIZES = '(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 80px) / 2), calc((100vw - 160px) / 3)'

// Fisher–Yates: an unbiased random pick of `count` projects.
function pickRandom<T>(items: T[], count: number) {
  const pool = [...items]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

// The homepage showcase. The static page ships the first `count` projects,
// which is what search engines and visitors without JavaScript see; in the
// browser a fresh random set is chosen on every visit, including which
// project takes the large lead card. The section sits below the hero, so
// the swap happens before it scrolls into view.
export default function FeaturedProjects({ projects, count = 4 }: { projects: FeaturedProject[]; count?: number }) {
  const [shown, setShown] = useState(() => projects.slice(0, count))

  useEffect(() => {
    setShown(pickRandom(projects, count))
  }, [projects, count])

  return (
    <div className="home-project-grid">
      {shown.map((project, index) => (
        <Link
          prefetch={false}
          href={`/work/${project.slug}`}
          key={project.slug}
          data-motion-card
          className={`home-project-card group ${index === 0 ? 'home-project-card--lead' : ''}`}
          aria-label={`View ${project.title}`}
        >
          <div className="home-project-card__media">
            <img
              {...project.image}
              alt={project.alt}
              sizes={index === 0 ? LEAD_SIZES : CARD_SIZES}
              loading="lazy"
              decoding="async"
              className="home-project-card__image"
            />
          </div>
          <div className="home-project-card__caption">
            <div className="home-project-card__copy">
              <div className="home-project-card__context">
                <span>{project.category}</span>
                <span>{project.location}</span>
              </div>
              <h3 className="home-project-card__title">{project.title}</h3>
              {index === 0 && project.description && (
                <p className="home-project-card__description">{project.description}</p>
              )}
            </div>
            <span className="home-project-card__action" aria-hidden="true">
              <span className="home-project-card__drg">
                <span className="sheet-header__label">Sheet</span>
                <span>{project.sheet}</span>
              </span>
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 19 19 5M8 5h11v11" />
              </svg>
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
