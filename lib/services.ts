import servicesData from '../data/services.json'

type ServiceSection = { title: string; description: string }

export type Service = {
  title: string
  slug: string
  description: string
  metaDescription: string
  intro: string
  scope: ServiceSection[]
  approach: string
  steps: ServiceSection[]
  feeNote: string
  projectSlugs?: string[]
}

export const services: Service[] = servicesData.services

export function serviceHref(service: Pick<Service, 'slug'>) {
  return `/services/${service.slug}/`
}

export function findService(slug: string) {
  return services.find((service) => service.slug === slug)
}
