import type { Metadata } from 'next'
import Link from 'next/link'
import NavBar from './components/NavBar'
import { SheetTag } from './components/SheetHeader'
import { SHEETS } from '../lib/sheets'
import { contact } from '../lib/contact'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page could not be found. Explore architecture and interior design projects, read the journal or contact Abdulrahman.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="site-shell min-h-screen">
      <NavBar forceLight />
      <main id="main" tabIndex={-1} className="page-header px-6 md:px-12 pt-40 md:pt-52 pb-28 max-w-7xl mx-auto">
        <SheetTag sheet={SHEETS.notFound} label="Sheet missing" />
        <h1 className="font-display text-4xl md:text-7xl font-light tracking-tight max-w-3xl">This page is out of the picture.</h1>
        <p className="text-sm text-zinc-500 font-light leading-relaxed mt-8 max-w-xl">The link may have changed, or the page may no longer exist. There is still plenty to explore.</p>
        <nav aria-label="Explore the site" className="mt-12 flex flex-wrap gap-x-8 gap-y-6 text-xs uppercase tracking-widest">
          <Link prefetch={false} href="/" className="text-link">Home →</Link>
          <Link prefetch={false} href="/work/" className="text-link">View projects →</Link>
          <Link prefetch={false} href="/blog/" className="text-link">Journal →</Link>
          <a href={`mailto:${contact.email}`} className="text-link">Get in touch →</a>
        </nav>
      </main>
    </div>
  )
}
