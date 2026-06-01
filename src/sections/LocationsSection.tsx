import { ScrollReveal } from '../components/ScrollReveal'
import { Icon } from '../components/Icon'
import { locations, locationSummaries } from '../data/locations'
import { images } from '../data/images'
import { Section } from '../components/Section'

const locationImages = images.locations

export function LocationsSection() {
  return (
    <Section id="locations" alternate className="py-section-gap">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-display text-display-lg text-primary mb-4">Our Locations</h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Find a quiet corner, a fresh roast, and a warm welcome at any of our Brussels Brewery
            locations.
          </p>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 mb-20">
          {locationSummaries.map((loc, i) => (
            <ScrollReveal key={loc.name} delay={i * 0.1}>
              <div className="flex flex-col items-center gap-2 text-center hover:-translate-y-1 transition-transform">
                <h3 className="text-label-sm text-primary uppercase tracking-widest">{loc.name}</h3>
                <p className="text-body-md text-on-surface-variant text-sm">
                  {loc.lines.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="space-y-24">
          {locations.map((loc, i) => {
            const imgSrc = locationImages[loc.image as keyof typeof locationImages]
            const imageBlock = (
              <div className="h-[380px] lg:h-[480px] rounded-xl overflow-hidden shadow-sm bg-paper-white/40 relative group">
                <img
                  src={imgSrc}
                  alt={`${loc.name} cafe interior`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            )
            const textBlock = (
              <div className="space-y-6">
                <div className="space-y-2">
                  {loc.badge && (
                    <span className="inline-block bg-secondary-container/70 text-secondary text-label-sm uppercase tracking-widest px-3 py-1 rounded-full">
                      {loc.badge}
                    </span>
                  )}
                  <h3 className="font-display text-headline-lg text-primary">{loc.name}</h3>
                  <p className="text-body-md text-on-surface-variant">{loc.description}</p>
                </div>
                <div className="space-y-4 pt-4 border-t border-outline/30">
                  <div className="flex items-start gap-3">
                    <Icon name="location_on" className="text-secondary mt-1" />
                    <div>
                      <p className="text-label-sm text-primary uppercase tracking-wider mb-1">Address</p>
                      <p className="text-body-md text-on-surface-variant">
                        {loc.address.map((line) => (
                          <span key={line}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="schedule" className="text-secondary mt-1" />
                    <div>
                      <p className="text-label-sm text-primary uppercase tracking-wider mb-1">Hours</p>
                      <p className="text-body-md text-on-surface-variant">
                        {loc.hours.map((line) => (
                          <span key={line}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    type="button"
                    className="border border-primary text-primary text-label-sm uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-paper-white transition-colors"
                  >
                    Get Directions
                  </button>
                  {loc.id === 'brussels' && (
                    <button
                      type="button"
                      className="bg-primary text-paper-white text-label-sm uppercase tracking-widest px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Order Ahead
                    </button>
                  )}
                </div>
              </div>
            )

            return (
              <ScrollReveal key={loc.id} delay={i * 0.05}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {loc.imageFirst ? (
                    <>
                      <div className="lg:col-span-5 order-2 lg:order-1">{textBlock}</div>
                      <div className="lg:col-span-7 order-1 lg:order-2">{imageBlock}</div>
                    </>
                  ) : (
                    <>
                      <div className="lg:col-span-7">{imageBlock}</div>
                      <div className="lg:col-span-5">{textBlock}</div>
                    </>
                  )}
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
