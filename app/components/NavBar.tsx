'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavBarProps {
  forceLight?: boolean
  heroGradient?: boolean
}

export default function NavBar({ forceLight = false, heroGradient = false }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isLight = forceLight || scrolled

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {heroGradient && !scrolled && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none" />
      )}

      <div
        className={`
          relative flex justify-between items-center
          px-4 py-5 md:px-12 md:py-6
          transition-all duration-300 ease-in-out
          ${isLight
            ? 'bg-white/80 backdrop-blur-md border-b border-zinc-100 shadow-sm'
            : 'bg-transparent border-b border-transparent'
          }
        `}
      >
        <Link
          prefetch={false}
          href="/"
          className={`
            text-xs uppercase tracking-wider md:tracking-widest font-light transition-colors duration-300
            ${isLight ? 'text-black hover:opacity-50' : 'text-white hover:opacity-50'}
          `}
        >
          <span>ADAV33ZE</span>
          <span className="brand-mark" aria-hidden="true" />
        </Link>

        <div aria-label="Primary navigation" className={`
          flex gap-4 md:gap-8 text-xs uppercase tracking-wider md:tracking-widest transition-colors duration-300
          ${isLight ? 'text-black' : 'text-white'}
        `}>
          <Link prefetch={false} href="/work/" aria-current={pathname.startsWith('/work') ? 'page' : undefined}>Work</Link>
          <Link prefetch={false} href="/blog/" aria-current={pathname.startsWith('/blog') ? 'page' : undefined}>Journal</Link>
          <Link prefetch={false} href="/about/" aria-current={pathname.replace(/\/$/, '') === '/about' ? 'page' : undefined}>About</Link>
          <Link prefetch={false} href="/services/" aria-current={pathname === '/services' || pathname.startsWith('/services/') ? 'page' : undefined}>Services</Link>
        </div>
      </div>
    </nav>
  )
}
