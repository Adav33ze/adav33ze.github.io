'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollMotion() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      const heroes = gsap.utils.toArray<HTMLElement>('[data-motion-hero]')
      heroes.forEach((hero) => {
        gsap.fromTo(
          hero.querySelectorAll('[data-hero-content]'),
          { y: 48, autoAlpha: 0, filter: 'blur(12px)', clipPath: 'inset(0 0 100% 0)' },
          { y: 0, autoAlpha: 1, filter: 'blur(0px)', clipPath: 'inset(0 0 0% 0)', duration: 1.15, stagger: 0.1, ease: 'expo.out', delay: 0.18 }
        )

        gsap.fromTo(hero.querySelectorAll('img, video'), {
          scale: 1.08,
          yPercent: -2,
        }, {
          scale: 1,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.25,
          },
        })
      })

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

    return () => context.revert()
  }, [pathname])

  return null
}
