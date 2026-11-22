import Link from 'next/link'
import { services, serviceHref } from '../../lib/services'
import { serviceSheet } from '../../lib/sheets'

// `numbered` shows each service's own sheet (ED-000, ID-000…), the way a
// schedule references the drawings it lists.
export default function ServiceList({ numbered = false }: { numbered?: boolean } = {}) {
  return (
    <ul className={`service-list${numbered ? ' service-list--sheet' : ''}`}>
      {services.map((service) => (
        <li key={service.slug}>
          <Link prefetch={false} href={serviceHref(service)} data-motion-card className="service-list__link group">
            {numbered && <span className="service-list__ref">{serviceSheet(service.slug, service.title)}</span>}
            <h3 className="service-list__title">{service.title}</h3>
            <p className="service-list__description">{service.description}</p>
            <svg className="service-list__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
              <path d="M4 12h15m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  )
}
