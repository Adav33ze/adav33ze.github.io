'use client'

import { useState, useRef, useEffect, useId } from 'react'
import { contactMethods } from '../../lib/contact'

type Variant = 'hero' | 'about'

export default function ContactButton({ variant = 'hero' }: { variant?: Variant }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return

    function handlePointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    function handleFocusOut(e: FocusEvent) {
      if (ref.current && !ref.current.contains(e.relatedTarget as Node | null)) {
        setOpen(false)
      }
    }

    const root = ref.current
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    root?.addEventListener('focusout', handleFocusOut)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      root?.removeEventListener('focusout', handleFocusOut)
    }
  }, [open])

  const icons = {
    WhatsApp: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
    ),
    Telegram: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
    ),
    Email: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
    ),
  }

  const options = contactMethods.map((method) => ({
    ...method,
    icon: icons[method.label as keyof typeof icons],
  }))

  const links = (itemClass: string) =>
    options.map((opt) => (
      <li key={opt.label} className="border-b border-zinc-100 last:border-0">
        <a
          href={opt.href}
          target={opt.href.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className={itemClass}
        >
          <span className="text-zinc-500" aria-hidden="true">{opt.icon}</span>
          {opt.label}
        </a>
      </li>
    ))

  const chevron = (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M2 3.5 5 6.5 8 3.5" />
    </svg>
  )

  if (variant === 'hero') {
    // The menu opens in normal flow directly below its own button. The hero
    // clips overflow and the two actions wrap onto two rows on phones, so a
    // floating menu either gets cut off or covers "View Projects".
    return (
      <div ref={ref} className="flex flex-col items-start">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={menuId}
          className="hero-secondary-action text-xs uppercase tracking-widest border border-white/40 text-white px-6 py-3 hover:border-white transition-colors flex items-center gap-2"
        >
          Get in Touch
          {chevron}
        </button>
        <ul
          id={menuId}
          hidden={!open}
          className="mt-2 bg-white text-black min-w-full shadow-2xl"
        >
          {links(
            'flex items-center gap-3 px-4 py-3 min-h-[44px] text-xs uppercase tracking-widest hover:bg-zinc-100 focus-visible:bg-zinc-100 transition-colors'
          )}
        </ul>
      </div>
    )
  }

  // About variant: text link style
  return (
    <div className="relative" ref={ref}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={menuId}
        className="text-link text-xs uppercase tracking-widest border-b border-zinc-300 pb-1 text-[#bcb8ad] hover:text-white transition-colors flex items-center gap-1.5"
      >
        Get in Touch →
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute top-full left-0 mt-2 bg-white text-black min-w-[160px] shadow-2xl border border-zinc-100 z-50"
      >
        {links(
          'flex items-center gap-3 px-4 py-3 min-h-[44px] text-xs uppercase tracking-widest hover:bg-zinc-50 focus-visible:bg-zinc-50 transition-colors'
        )}
      </ul>
    </div>
  )
}
