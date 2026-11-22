'use client'

import { useEffect, useState } from 'react'
import ContactMenu from './ContactMenu'
import { contactMethods } from '../../lib/contact'

// The site-wide "Get in touch" button. It waits until the visitor has
// scrolled past the opening screen, so it never sits over the hero or a
// page header on arrival.
export default function FloatingEnquiry() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.75)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <aside className={`floating-enquiry ${visible ? 'is-visible' : ''}`} aria-label="Project enquiries" inert={!visible}>
      <ContactMenu label="Get in touch" methods={contactMethods} align="right" variant="button" />
    </aside>
  )
}
