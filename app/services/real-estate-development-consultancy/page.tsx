import Link from 'next/link'
import NavBar from '../../components/NavBar'
import ContactMenu from '../../components/ContactMenu'
import StructuredData from '../../components/StructuredData'
import { contactMethods } from '../../../lib/contact'
import { breadcrumbs, canonicalUrl, pageMetadata, siteUrl } from '../../../lib/seo'

const servicePath = '/services/real-estate-development-consultancy'
const serviceTitle = 'Real Estate & Development Consultancy'
const description = 'Real estate development consultancy in Abuja for property owners, developers and businesses. Development briefs, design review and construction planning.'

export const metadata = pageMetadata({
  path: servicePath,
  title: `${serviceTitle} in Abuja`,
  description,
})

const areas = [
  {
    title: 'Development briefs and early decisions',
    description: 'Review the intended use, space requirements, site information, and project priorities before design progresses. Identify missing information and the consultants needed to assess the proposal further.',
  },
  {
    title: 'Design and scope review',
    description: 'Review layouts, specifications, and the relationship between the architectural and interior proposals. Raise questions about usability, construction requirements, and gaps in the scope before they become site problems.',
  },
  {
    title: 'Construction and delivery planning',
    description: 'Review how the project will move from drawings to site. Establish priorities for approvals, consultant inputs, procurement, contractor coordination, and the construction programme.',
  },
  {
    title: 'Projects already under way',
    description: 'Assess the available drawings, progress information, and outstanding decisions on an active or stalled project. Identify coordination gaps and agree practical steps with the owner and project team.',
  },
]

const steps = [
  { title: 'Discuss the project', description: 'Share the location, current stage, available drawings, and the decision or problem you need help with.' },
  { title: 'Agree the scope and fee', description: 'We agree what needs reviewing, the information required, whether a site visit is needed, and the fee before work starts.' },
  { title: 'Review and recommend', description: 'I review the agreed material and set out findings, questions for the project team, and recommended next steps. Any follow-up support is agreed separately.' },
]

const enquiry = 'Hello Abdulrahman, I would like to discuss real estate and development consultancy.\n\nProject location:\nCurrent stage:\nAdvice needed:'
const enquiryMethods = contactMethods.map((method) => ({
  ...method,
  href: method.label === 'Email'
    ? `${method.href}?subject=${encodeURIComponent(serviceTitle)}&body=${encodeURIComponent(enquiry)}`
    : method.label === 'WhatsApp'
      ? `${method.href}?text=${encodeURIComponent(enquiry)}`
      : method.href,
}))

export default function RealEstateConsultancyPage() {
  return (
    <div className="site-shell">
      <NavBar forceLight />
      <StructuredData data={[
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: serviceTitle, path: servicePath }]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${canonicalUrl(servicePath)}#service`,
          name: serviceTitle,
          serviceType: serviceTitle,
          description,
          url: canonicalUrl(servicePath),
          provider: { '@id': `${siteUrl}/#abdulrahman` },
          areaServed: { '@type': 'Country', name: 'Nigeria' },
        },
      ]} />

      <header data-motion-section className="page-header consultancy-header pt-40 md:pt-52 pb-20 md:pb-28 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <Link prefetch={false} href="/services/" className="text-link text-xs uppercase tracking-widest mb-10">All services →</Link>
          <h1 className="font-display font-light">Real Estate &amp; Development Consultancy</h1>
          <p className="text-base md:text-xl font-light text-zinc-700 leading-relaxed max-w-2xl mt-10">
            I advise property owners, developers, and businesses on what to build, how to prepare
            for construction, and what needs attention on an existing project.
          </p>
          <div className="mt-8 max-w-xs">
            <ContactMenu label="Discuss your project" methods={enquiryMethods} variant="button" />
          </div>
        </div>
      </header>

      <section data-motion-section className="editorial-section editorial-section--bone py-28 md:py-36 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl md:text-4xl font-light">Where I can help</h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-zinc-200">
            {areas.map((area) => (
              <div key={area.title} className="py-8 first:pt-0 last:pb-0">
                <h3 className="font-display text-2xl md:text-3xl font-light mb-3">{area.title}</h3>
                <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed max-w-2xl">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-motion-section className="editorial-section py-28 md:py-36 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl md:text-4xl font-light">Experience behind the advice</h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-sm md:text-base font-light text-zinc-600 leading-relaxed max-w-2xl">
            <p>
              My consultancy draws on over a decade in architecture, interiors, construction,
              and project management across residential, hospitality, and institutional work.
              As Project Operations Manager at Fazab International Limited in Abuja, I oversee
              developments from inception to handover, coordinating design, statutory approvals,
              consultants, and contractors.
            </p>
            <p>
              This work means dealing with the decisions that connect a brief to a completed
              building: what the drawings require, who needs to be involved, and what has to
              happen before the next stage can proceed.
            </p>
            <Link prefetch={false} href="/about/" className="text-link text-xs uppercase tracking-widest">Read my profile →</Link>
          </div>
        </div>
      </section>

      <section data-motion-section className="editorial-section editorial-section--bone py-28 md:py-36 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl md:text-4xl font-light">How it works</h2>
            <p className="text-sm text-zinc-600 font-light leading-relaxed mt-5 max-w-xs">
              Consultancy is scoped individually. The fee depends on the question, project
              stage, and level of review required.
            </p>
          </div>
          <ol className="lg:col-span-8 space-y-10">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="text-xs text-zinc-500 tabular-nums pt-2" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-light mb-3">{step.title}</h3>
                  <p className="text-sm md:text-base font-light text-zinc-600 leading-relaxed max-w-2xl">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-motion-section className="editorial-section--ink py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title font-display text-4xl md:text-6xl font-light max-w-3xl leading-none mb-8">What does your project need next?</h2>
          <p className="text-sm md:text-base font-light leading-relaxed text-zinc-400 max-w-xl mb-10">
            Send the location, current stage, and the issue you want to work through.
            We can then discuss whether a focused review or ongoing advisory support would help.
          </p>
          <div className="max-w-xs">
            <ContactMenu label="Enquire about consultancy" methods={enquiryMethods} variant="button-dark" />
          </div>
        </div>
      </section>

      <footer className="site-footer text-zinc-500 text-[10px] uppercase tracking-widest py-10 px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <p>© 2026 Abdulrahman. All rights reserved.</p>
          <Link prefetch={false} href="/services/" className="hover:text-white transition-colors">All services →</Link>
        </div>
      </footer>
    </div>
  )
}
