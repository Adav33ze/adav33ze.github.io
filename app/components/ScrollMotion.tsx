'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollMotion() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let revert: (() => void) | undefined
    // Load decorative scroll effects separately after the first paint.
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
      // Hero text stays visible; hiding it during hydration delays LCP.
      const heroFrame = document.querySelector<HTMLElement>('[data-motion-hero] .home-hero__frame')
      if (heroFrame) {
        gsap.to(heroFrame, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: '[data-motion-hero]', start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      gsap.utils.toArray<HTMLElement>('[data-motion-section]').forEach((section) => {
        const heading = section.querySelector<HTMLElement>('h1, h2')
        const cards = section.querySelectorAll<HTMLElement>('[data-motion-card]')
        const images = section.querySelectorAll<HTMLImageElement>('[data-motion-image]')
        const slideFrames = section.querySelectorAll<HTMLElement>('[data-motion-slide]')

        if (heading) {
          gsap.fromTo(
            heading,
            { y: 36, autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' },
            {
              y: 0,
              autoAlpha: 1,
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.9,
              ease: 'expo.out',
              scrollTrigger: { trigger: section, start: 'top 76%' },
            }
          )
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 56, autoAlpha: 0, clipPath: 'inset(0 0 14% 0)' },
            {
              y: 0,
              autoAlpha: 1,
              clipPath: 'inset(0 0 0% 0)',
              duration: 0.9,
              stagger: 0.11,
              ease: 'expo.out',
              // Leaving the clip in place would crop focus outlines on linked cards.
              clearProps: 'clipPath',
              scrollTrigger: { trigger: section, start: 'top 70%' },
            }
          )
        }

        images.forEach((image) => {
          const zoomAmount = image.dataset.motionZoom === 'strong' ? 1.14 : 1.08

          gsap.fromTo(
            image,
            { yPercent: -4, scale: zoomAmount },
            {
              yPercent: 4,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: {
                trigger: image.parentElement ?? section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            }
          )
        })

        slideFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            { yPercent: 8, clipPath: 'inset(12% 0 0 0)' },
            {
              yPercent: -4,
              clipPath: 'inset(0% 0 0 0)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            }
          )
        })
      })
      })
      revert = () => context.revert()
    }).catch(() => { /* Content remains visible if decorative effects cannot load. */ })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [pathname])

  return null
}
