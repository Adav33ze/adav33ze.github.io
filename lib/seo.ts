import type { Metadata } from 'next'
import hero from '../data/hero.json'
import { publicMediaPath } from './media'

export const siteUrl = 'https://www.adav33ze.com'
export const siteName = 'ADAV33ZE'
export const defaultTitle = 'Architecture & Real Estate Consultancy in Abuja | Abdulrahman'
export const defaultDescription = 'Architecture, interior design, 3D visualisation and real estate development consultancy by Abdulrahman in Abuja. Advice from project brief through construction.'

export function canonicalUrl(path = '/') {
  const pathname = `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${siteUrl}${pathname === '/' ? '/' : `${pathname}/`}`
}

type PageMetadata = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  publishedTime?: string
}

export function pageMetadata({ title, description, path, image, imageAlt, publishedTime }: PageMetadata): Metadata {
  const url = canonicalUrl(path)
  // A generated JPEG is widely supported by social sharing crawlers.
  const images = [{ url: image ? new URL(publicMediaPath(image), siteUrl).href : `${siteUrl}/social-preview.jpg`, alt: imageAlt || hero.alt, ...(!image && { width: 1200, height: 630 }) }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: 'en_NG',
      images,
      ...(publishedTime
        ? { type: 'article' as const, publishedTime, authors: [canonicalUrl('/about')] }
        : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: canonicalUrl(item.path),
    })),
  }
}
