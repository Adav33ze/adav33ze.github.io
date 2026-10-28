import type { MetadataRoute } from 'next'
import portfolioData from '../data/portfolio.json'
import blogData from '../data/blog.json'
import { canonicalUrl } from '../lib/seo'
import { services, serviceHref } from '../lib/services'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  // A rebuild is not a content update. Use actual dates where available.
  return [
    ...['/', '/work', '/about', '/services', '/blog'].map((path) => ({ url: canonicalUrl(path) })),
    ...services.map((service) => ({ url: canonicalUrl(serviceHref(service)) })),
    ...portfolioData.projects.map((project) => ({ url: canonicalUrl(`/work/${project.slug}`) })),
    ...blogData.posts.map((post) => ({ url: canonicalUrl(`/blog/${post.slug}`), lastModified: new Date(post.date) })),
  ]
}
