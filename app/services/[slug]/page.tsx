import { notFound } from 'next/navigation'
import ServiceDetail from '../../components/ServiceDetail'
import { findService, services, serviceHref } from '../../../lib/services'
import { pageMetadata } from '../../../lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const service = findService(slug)
  if (!service) notFound()
  return pageMetadata({
    path: serviceHref(service),
    title: `${service.title} in Abuja`,
    description: service.metaDescription,
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = findService(slug)
  if (!service) notFound()
  return <ServiceDetail service={service} />
}
