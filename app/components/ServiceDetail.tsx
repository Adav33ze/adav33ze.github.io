import Link from 'next/link'
import NavBar from './NavBar'
import ContactMenu from './ContactMenu'
import ResponsiveImage from './ResponsiveImage'
import RenderingPackages from './RenderingPackages'
import StructuredData from './StructuredData'
import SheetHeader from './SheetHeader'
import { pad2, serviceSheet } from '../../lib/sheets'
import portfolioData from '../../data/portfolio.json'
import { projectEnquiryMethods } from '../../lib/contact'
import { publicMediaPath } from '../../lib/media'
import { breadcrumbs, canonicalUrl, siteUrl } from '../../lib/seo'
import { services, serviceHref, type Service } from '../../lib/services'

export default function ServiceDetail({ service }: { service: Service }) {
  const path = serviceHref(service)
  const methods = projectEnquiryMethods(service.title)
  const hasPricing = service.slug === '3d-visualisation'
  const serviceIndex = services.findIndex((s) => s.slug === service.slug)
  const projects = portfolioData.projects.filter((project) => (service.projectSlugs ?? []).includes(project.slug))

  return (
    <div className="site-shell">
      <NavBar forceLight />
      <StructuredData data={[
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path }]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${canonicalUrl(path)}#service`,
          name: service.title,
          serviceType: service.title,
          description: service.metaDescription,
          url: canonicalUrl(path),
          provider: { '@id': `${siteUrl}/#abdulrahman` },
          areaServed: { '@type': 'Country', name: 'Nigeria' },
        },
      ]} />

      <main id="main" tabIndex={-1}>
        <header data-motion-section className="page-header service-detail-header pt-36 md:pt-48 pb-16 md:pb-24 px-6 md:px-12 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display font-light">{service.title}</h1>
            <p className="text-base md:text-xl font-light text-zinc-700 leading-relaxed max-w-2xl mt-8">{service.intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-full max-w-xs">
                <ContactMenu label="Discuss your project" methods={methods} variant="button" />
              </div>
              {hasPricing && <a href="#pricing" className="text-link text-xs uppercase tracking-widest">View rendering packages ↓</a>}
            </div>
            <SheetHeader
              sheet={serviceSheet(serviceIndex)}
              title="Services"
              titleAs="div"
              className="page-sheet"
              cells={[{ label: 'Scope areas', value: pad2(service.scope.length) }]}
              link={{ href: '/services/', label: 'All services' }}
            />
          </div>
        </header>

        <section data-motion-section className="editorial-section editorial-section--bone py-20 md:py-28 px-6 md:px-12 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <h2 className="lg:col-span-4 font-display text-3xl md:text-4xl font-light">What the service covers</h2>
            <div className="lg:col-span-8 divide-y divide-zinc-200">
              {service.scope.map((area) => (
                <div key={area.title} className="py-7 first:pt-0 last:pb-0">
                  <h3 className="font-display text-2xl md:text-3xl font-light mb-3">{area.title}</h3>
                  <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed max-w-2xl">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-motion-section className="editorial-section py-20 md:py-28 px-6 md:px-12 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <h2 className="lg:col-span-4 font-display text-3xl md:text-4xl font-light">How I work</h2>
            <div className="lg:col-span-8 max-w-2xl">
              <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed">{service.approach}</p>
              <Link prefetch={false} href="/about/" className="text-link text-xs uppercase tracking-widest mt-5">Read my profile →</Link>
              <ol className="space-y-8 mt-12">
                {service.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-5">
                    <span className="text-xs text-zinc-500 tabular-nums pt-2" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl font-light mb-3">{step.title}</h3>
                      <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="editorial-rule border-t mt-10 pt-7">
                <h3 className="font-display text-2xl font-light mb-3">Scope and fees</h3>
                <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed">{service.feeNote}</p>
              </div>
            </div>
          </div>
        </section>

        {projects.length > 0 && (
          <section data-motion-section className="editorial-section editorial-section--bone py-20 md:py-28 px-6 md:px-12 border-b border-zinc-200">
            <div className="max-w-7xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-light mb-10">Related work</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {projects.map((project) => (
                  <Link key={project.slug} prefetch={false} href={`/work/${project.slug}/`} className="group">
                    <div className="overflow-hidden aspect-[4/3]">
                      <ResponsiveImage
                        src={publicMediaPath(project.image)} alt={project.alt_text}
                        sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1376px) calc((100vw - 144px) / 2), 616px"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </div>
                    <p className="text-xs uppercase tracking-widest text-zinc-500 mt-5 mb-2">{project.category}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-light">{project.title} →</h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {hasPricing && <RenderingPackages />}

        <section data-motion-section className="editorial-section--ink py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="section-title font-display text-4xl md:text-6xl font-light max-w-3xl leading-none mb-7">Tell me about your project</h2>
            <p className="text-sm md:text-base font-light leading-relaxed text-zinc-400 max-w-xl mb-8">
              Share the location, current stage, and what you need help with.
              I can then advise on the scope and information needed to get started.
            </p>
            <div className="max-w-xs">
              <ContactMenu label="Send a project enquiry" methods={methods} variant="button-dark" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link prefetch={false} href="/services/" className="hover:text-white transition-colors">All services →</Link>
        </div>
      </footer>
    </div>
  )
}
