import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import ScrollMotion from './components/ScrollMotion'
import Analytics from './components/Analytics'
import StructuredData from './components/StructuredData'
import { siteUrl, siteName, canonicalUrl, defaultTitle, defaultDescription } from '../lib/seo'
import { contact } from '../lib/contact'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  // Real italic for the hero definition, instead of a browser-slanted roman.
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: '%s | ADAV33ZE' },
  description: defaultDescription,
  applicationName: siteName,
  authors: [{ name: 'Abdulrahman', url: canonicalUrl('/about') }],
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} scroll-smooth overflow-x-hidden`} suppressHydrationWarning>
      <body className="antialiased overflow-x-hidden">
        <a href="#main" className="skip-link">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true" />
        <ScrollMotion />
        <StructuredData data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person', '@id': `${siteUrl}/#abdulrahman`,
              name: 'Abdulrahman', alternateName: siteName,
              url: canonicalUrl('/about'), jobTitle: 'Architect & Interior Designer',
              email: contact.email,
              homeLocation: { '@type': 'Place', name: 'Abuja, Nigeria' },
              knowsAbout: ['Architecture', 'Interior design', 'Architectural visualization', 'Real estate development', 'Construction project management'],
            },
            {
              '@type': 'WebSite', '@id': `${siteUrl}/#website`,
              name: siteName, url: canonicalUrl(), inLanguage: 'en',
              publisher: { '@id': `${siteUrl}/#abdulrahman` },
            },
          ],
        }} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
