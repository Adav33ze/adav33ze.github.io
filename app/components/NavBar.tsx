'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [['Work', '/work/'], ['Journal', '/blog/'], ['About', '/about/'], ['Services', '/services/']] as const

export default function NavBar() {
  const path = usePathname().replace(/\/$/, '') + '/'
  return (
    <nav className="studio-nav" aria-label="Primary">
      <Link className="studio-brand" href="/" aria-label="adavize, home">
        <span className="studio-mark" aria-hidden="true" />
      </Link>
      <div className="studio-links">
        {pages.map(([label, href]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>{label}</Link>
        ))}
      </div>
    </nav>
  )
}
