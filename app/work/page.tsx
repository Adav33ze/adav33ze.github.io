import Link from 'next/link'
import NavBar from '../components/NavBar'
import portfolioData from '../../data/portfolio.json'
import { publicMediaPath } from '../../lib/media'
import ResponsiveImage from '../components/ResponsiveImage'
import SheetHeader from '../components/SheetHeader'
import { SHEETS, pad2, projectSheet } from '../../lib/sheets'
import { pageMetadata } from '../../lib/seo'

export const metadata = pageMetadata({
  path: '/work',
  title: 'Architecture & Interior Design Projects | Abdulrahman',
  description: 'Selected architecture and interior design projects by Abdulrahman, based in Abuja and working across Nigeria and internationally.',
})

export default function WorkPage() {
  const projects = portfolioData.projects

  return (
    <div className="site-shell">
      {/* NAV */}
      <NavBar />

      {/* HEADER */}
      <header data-motion-section className="page-header pt-40 md:pt-52 pb-20 md:pb-28 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          {/* FIX: text-4xl base (was text-5xl) */}
          <h1 className="font-display text-4xl md:text-7xl font-light tracking-tight max-w-2xl">
            Selected work, 2013 to present.<span className="sr-only"> Architecture &amp; interior design</span>
          </h1>
          <p className="mt-6 text-sm font-light text-zinc-500 max-w-xl">
            Residential, hospitality, and institutional projects across Abuja and beyond, from early concept through to completed construction.
          </p>
          <SheetHeader
            sheet={SHEETS.work}
            title="Work"
            titleAs="div"
            className="page-sheet"
            cells={[
              { label: 'Projects', value: pad2(projects.length) },
              { label: 'Since', value: '2013' },
            ]}
          />
        </div>
      </header>

      {/* GRID */}
      <main id="main" tabIndex={-1} data-motion-section className="editorial-section editorial-section--bone py-28 md:py-40 px-6 md:px-12">
        <div className="folio-grid max-w-7xl mx-auto">
          {projects.map((project: any, index: number) => (
            <Link
              prefetch={false}
              href={`/work/${project.slug}`}
              key={index}
              data-motion-card
              className="folio-card group flex flex-col"
            >
              <div className="folio-card__media relative w-full bg-zinc-100 overflow-hidden mb-6">
                <ResponsiveImage
                  src={publicMediaPath(project.image)}
                  alt={project.alt_text}
                  sizes={index % 4 === 0 || index % 4 === 3 ? '(max-width: 767px) calc(100vw - 48px), (max-width: 1376px) 58vw, 746px' : '(max-width: 767px) calc(100vw - 48px), (max-width: 1376px) 33vw, 427px'}
                  data-motion-image
                  data-motion-zoom="strong"
                  className="folio-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="folio-card__meta flex flex-col border-t border-zinc-200 pt-4 gap-3 md:flex-row md:justify-between md:items-start md:gap-0">
                <div>
                  <h2 className="folio-card__title font-body text-lg font-normal tracking-tight text-black">
                    {project.title}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">{project.location}</p>
                  {project.description && (
                    <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed max-w-xs">
                      {project.description}
                    </p>
                  )}
                </div>
                <span className="folio-card__tag self-start md:ml-4 md:shrink-0">
                  <span className="sheet-header__label">Sheet {projectSheet(project.slug)}</span>
                  <span className="folio-card__category">{project.category}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* FOOTER — FIX: stacks vertically on mobile */}
      <footer className="site-footer bg-black text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link href="/" className="hover:text-white transition-colors">Back to Home</Link>
        </div>
      </footer>

    </div>
  )
}
