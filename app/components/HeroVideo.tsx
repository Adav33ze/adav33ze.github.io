'use client'

import { useEffect, useRef, useState } from 'react'
import { imageAttributes } from '../../lib/media'

// How many times the hero animation plays before it rests on the still.
const PLAYS = 1
// Wait this long after load before fetching the animation, so the still
// paints first and stays the page's largest image for loading metrics.
const START_DELAY_MS = 800

type Phase = 'still' | 'playing' | 'done'

export default function HeroVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>('still')

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Visitors who reduce motion or save data only ever see the still.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (reducedMotion || saveData) return

    let plays = 0
    let cancelled = false

    const onPlaying = () => setPhase('playing')
    const onEnded = () => {
      plays += 1
      if (plays < PLAYS) {
        video.currentTime = 0
        void video.play().catch(() => setPhase('done'))
      } else {
        setPhase('done')
      }
    }
    // A video that fails to load or play leaves the still in place.
    const onError = () => setPhase('done')

    video.addEventListener('playing', onPlaying)
    video.addEventListener('ended', onEnded)
    video.addEventListener('error', onError)

    const timer = window.setTimeout(() => {
      if (cancelled) return
      video.src = src
      void video.play().catch(onError)
    }, START_DELAY_MS)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('ended', onEnded)
      video.removeEventListener('error', onError)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [src])


  return (
    <>
      {/* The still is always underneath: first paint, fallback and resting state. */}
      <img
        {...imageAttributes(poster)}
        alt={alt}
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="cover-media"
      />
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className={`cover-media hero-animation ${phase === 'playing' ? 'is-visible' : ''}`}
      />
    </>
  )
}
