'use client'

import { useEffect, useRef, useState } from 'react'
import { imageAttributes } from '../../lib/media'

export default function HeroVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let cancelled = false
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    // Keep a responsive, high-priority poster visible before downloading video.
    const start = () => {
      if (cancelled || reducedMotion.matches || connection?.saveData) return
      video.src = src
      void video.play().catch(() => { /* The poster remains visible if autoplay is blocked. */ })
    }
    const timer = window.setTimeout(start, 1500)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [src])

  return (
    <>
      <img {...imageAttributes(poster)} alt={alt} sizes="100vw" fetchPriority="high" loading="eager" decoding="async" className="home-hero__media absolute inset-0 h-full w-full object-cover opacity-80" />
      <video ref={videoRef} muted loop playsInline preload="none" aria-hidden="true" onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} className={`home-hero__media absolute inset-0 h-full w-full object-cover ${playing ? 'opacity-80' : 'opacity-0'}`} />
    </>
  )
}
