import Link from 'next/link'
import NavBar from '../components/NavBar'
import portfolioData from '../../data/portfolio.json'
import { publicMediaPath } from '../../lib/media'

export const metadata = {
  title: 'Work — Abdulrahman | Architect & Interior Designer',
  description: 'Selected architecture and interior design projects by Abdulrahman, based in Abuja and working across Nigeria and internationally.',
}

export default function WorkPage() {
  const projects = portfolioData.projects

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      {/* NAV */}
      <NavBar forceLight />

      {/* HEADER */}
      <header data-motion-section className="pt-40 pb-16 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">Work</p>
          {/* FIX: text-4xl base (was text-5xl) */}
          <h1 className="font-display text-4xl md:text-7xl font-light tracking-tight max-w-2xl">
            Selected work, 2013 — present.
          </h1>
          <p className="mt-6 text-sm font-light text-zinc-500 max-w-xl">
            Residential, hospitality, and institutional projects across Abuja and beyond — from early concept through to completed construction.
          </p>
        </div>
      </header>

      {/* GRID */}
      <main className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {projects.map((project: any, index: number) => (
            <Link
              href={`/work/${project.slug}`}
              key={index}
              data-motion-card
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/2] w-full bg-zinc-100 overflow-hidden mb-6 transition-shadow duration-700 ease-out group-hover:shadow-2xl group-hover:-translate-y-1">
                <img
                  src={publicMediaPath(project.image)}
                  alt={project.alt_text}
                  data-motion-image
                  data-motion-zoom="strong"
                  className="folio-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col border-t border-zinc-200 pt-4 gap-3 md:flex-row md:justify-between md:items-start md:gap-0">
                <div>
                  <h3 className="font-body text-lg font-normal tracking-tight text-black">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">{project.location}</p>
                  {project.description && (
                    <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed max-w-xs">
                      {project.description}
                    </p>
                  )}
                </div>
                <span className="self-start text-xs font-light text-zinc-400 uppercase tracking-wider bg-zinc-100 px-3 py-1 rounded-full md:ml-4 md:shrink-0">
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* FOOTER — FIX: stacks vertically on mobile */}
      <footer className="bg-black text-zinc-500 text-[10px] uppercase tracking-widest py-8 px-6 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link href="/" className="hover:text-white transition-colors">Back to Home</Link>
        </div>
      </footer>

    </div>
  )
}
