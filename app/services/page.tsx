import Link from 'next/link'
import NavBar from '../components/NavBar'
import ContactMenu from '../components/ContactMenu'
import ServiceList from '../components/ServiceList'
import SheetHeader from '../components/SheetHeader'
import { SHEETS, pad2 } from '../../lib/sheets'
import StructuredData from '../components/StructuredData'
import { contactMethods } from '../../lib/contact'
import { breadcrumbs, canonicalUrl, pageMetadata } from '../../lib/seo'
import { services, serviceHref } from '../../lib/services'

export const metadata = pageMetadata({
  path: '/services',
  title: 'Architecture, Interiors & Consultancy Services in Abuja',
  description: 'Explore architectural design, interior design, project delivery, real estate development consultancy and 3D visualisation services by Abdulrahman in Abuja.',
})

export default function ServicesPage() {
  return (
    <div className="site-shell">
      <NavBar forceLight />
      <StructuredData data={[
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Services',
          itemListElement: services.map((service, index) => ({
            '@type': 'ListItem', position: index + 1, name: service.title, url: canonicalUrl(serviceHref(service)),
          })),
        },
      ]} />

      <main id="main" tabIndex={-1}>
        <header data-motion-section className="page-header services-header pt-36 md:pt-48 pb-16 md:pb-24 px-6 md:px-12 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display font-light">Services</h1>
            <p className="text-base md:text-xl font-light text-zinc-700 leading-relaxed max-w-2xl mt-8">
              Architectural and interior design, development advice, and support through
              construction. Choose a service to see what it covers and how I work.
            </p>
            <SheetHeader
              sheet={SHEETS.services}
              title="Services"
              titleAs="div"
              className="page-sheet"
              cells={[
                { label: 'Scope', value: 'Design, development advice, and project delivery' },
                { label: 'Items', value: pad2(services.length) },
              ]}
            />
          </div>
        </header>

        <section aria-labelledby="service-directory-title" data-motion-section className="editorial-section editorial-section--bone py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 id="service-directory-title" className="font-display text-3xl md:text-4xl font-light mb-8">Find the support you need</h2>
            <ServiceList sheet={SHEETS.services} />
          </div>
        </section>

        <section data-motion-section className="editorial-section--ink py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="section-title font-display text-4xl md:text-6xl font-light leading-none max-w-3xl mb-8">Not sure where to start?</h2>
            <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed max-w-xl mb-8">
              Tell me about the project and its current stage. We can work out which service fits,
              or where a combined appointment would make sense.
            </p>
            <div className="max-w-xs">
              <ContactMenu label="Discuss your project" methods={contactMethods} variant="button-dark" />
            </div>
          </div>
        </section>

      </main>
      <footer className="site-footer text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link prefetch={false} href="/" className="hover:text-white transition-colors">Back to Home</Link>
        </div>
      </footer>
    </div>
  )
}
