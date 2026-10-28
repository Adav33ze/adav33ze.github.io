import ContactMenu from './ContactMenu'
import ResponsiveImage from './ResponsiveImage'
import renderingPackages from '../../data/rendering-packages.json'
import { getUsdToNgnRate, formatNgn } from '../../lib/exchange-rate'
import { projectEnquiryMethods } from '../../lib/contact'
import { publicMediaPath } from '../../lib/media'

type RenderingData = {
  heroImage?: string
  heroImageAlt?: string
  categories: {
    id: string
    label: string
    image?: string
    imageAlt?: string
    tiers: {
      name: string
      renderCount: number
      bestFor: string
      turnaround: string
      price: number
      revisionsIncluded: number
    }[]
  }[]
  addOns: { label: string; amountUsd: number; isDelta: boolean }[]
}

export default async function RenderingPackages() {
  const { categories, addOns, heroImage, heroImageAlt } = renderingPackages as RenderingData
  const rate = await getUsdToNgnRate()
  const toNgn = (usd: number) => usd * rate

  return (
    <>
      {/* RENDERING PACKAGES */}
      <section id="pricing" data-motion-section className="editorial-section py-28 md:py-40 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl md:text-4xl font-light">Rendering packages</h2>
            <p className="text-sm font-light text-zinc-500 mt-4 max-w-xs">
              Every package includes three rounds of revision. Naira prices use a reference
              exchange rate. Confirm the total when booking.
            </p>
          </div>
          <div className="lg:col-span-8">
            {heroImage && (
              <ResponsiveImage src={publicMediaPath(heroImage)} alt={heroImageAlt || ''} sizes="(max-width: 1023px) calc(100vw - 48px), 800px" className="w-full aspect-[16/9] object-cover" />
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-16">
          {categories.map((category) => (
            <div key={category.id}>
              <h3 className="section-title font-display text-4xl md:text-6xl font-light tracking-[-.03em] mb-10">{category.label}</h3>

              {category.image && (
                <ResponsiveImage
                  src={publicMediaPath(category.image)}
                  alt={category.imageAlt || ''}
                  sizes="(max-width: 1376px) calc(100vw - 48px), 1280px"
                  className="w-full h-[40vh] md:h-[45vh] object-cover mb-8"
                />
              )}

              <div className="pricing-grid grid grid-cols-1 lg:grid-cols-3 gap-px bg-zinc-200">
                {category.tiers.map((tier) => {
                  const ngnPrice = toNgn(tier.price)
                  return (
                    <div key={tier.name} data-motion-card className="pricing-card bg-white p-8 md:p-10 flex flex-col">
                      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-6">
                        {tier.renderCount} Renders
                      </p>
                      <h4 className="font-display text-3xl font-light tracking-tight mb-2">{tier.name}</h4>
                      <p className="text-sm font-light text-zinc-500 mb-8">{tier.bestFor}</p>

                      <p className="font-display text-4xl md:text-5xl font-light tracking-tight mb-1">
                        {formatNgn(ngnPrice)}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-8">
                        ≈ ${tier.price} USD
                      </p>

                      <div className="text-xs uppercase tracking-widest text-zinc-400 space-y-3 mb-10">
                        <div className="flex justify-between border-t border-zinc-100 pt-3">
                          <span>Turnaround</span>
                          <span className="text-black">{tier.turnaround}</span>
                        </div>
                        <div className="flex justify-between border-t border-zinc-100 pt-3">
                          <span>Revisions</span>
                          <span className="text-black">{tier.revisionsIncluded} included</span>
                        </div>
                      </div>

                      <ContactMenu
                        label={`Select ${tier.name}`}
                        methods={projectEnquiryMethods(`${category.label}: ${tier.name}`)}
                        variant="button"
                        className="mt-auto"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADD-ONS */}
      <section data-motion-section className="editorial-section editorial-section--bone py-28 md:py-36 px-6 md:px-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="section-kicker text-xs uppercase tracking-widest text-zinc-400">Add-ons</p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {addOns.map((addOn) => {
              const ngnAmount = toNgn(addOn.amountUsd)
              const sign = addOn.isDelta ? '+' : ''
              return (
                <div key={addOn.label} data-motion-card className="editorial-rule flex flex-col gap-3 border-t pt-5">
                  <span className="text-sm font-light text-zinc-600">{addOn.label}</span>
                  <span className="font-body text-sm text-black">
                    {sign}
                    {formatNgn(ngnAmount)}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {sign}${addOn.amountUsd} USD
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </>
  )
}
